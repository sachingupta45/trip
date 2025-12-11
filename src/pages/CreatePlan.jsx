// Create Trip Page Component with Formik

import { useState } from 'react';
import { useNavigate } from "react-router-dom";

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { MapPin } from 'lucide-react';
import GoogleInput from "../components/UI/GoogleInput";
import { generateTripPlan } from '../services/geminiAiService';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/UI/dialog"
import { Button } from "@/components/UI/button"
import { useGoogleLogin } from '@react-oauth/google';
import { useUserInfo } from '@/services/ApiHitter';
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from '../services/Firebase';
import { Spinner } from "@/components/ui/spinner"



const CreateTripPage = ({ onBack }) => {
    const [opendialog, setOpenDialog] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    // Validation schema
    const validationSchema = Yup.object({
        destination: Yup.object()
            .required('Please select a destination')
            .nullable(),
        days: Yup.number()
            .required('Number of days is required')
            .positive('Days must be a positive number')
            .integer('Days must be a whole number')
            .min(1, 'Trip must be at least 1 day')
            .max(365, 'Trip cannot exceed 365 days'),
        budget: Yup.string()
            .required('Please select a budget option')
            .oneOf(['low', 'medium', 'high'], 'Invalid budget selection'),
        travelers: Yup.string()
            .required('Please select who you are traveling with')
            .oneOf(['solo', 'couple', 'family', 'friends'], 'Invalid traveler selection')
    });
    const [token, setToken] = useState(null);
    const navigate = useNavigate();

    // login function
    const login = useGoogleLogin({
        onSuccess: tokenResponse => {
            console.log("token start")
            console.log(tokenResponse, "savet the tokcen")
            setToken(tokenResponse.access_token);
            localStorage.setItem("user", tokenResponse.access_token);
            setOpenDialog(false);
        },
        onError: errorResponse => console.log(errorResponse)
    });
    const { data, isPending, error } = useUserInfo(token);

    console.log("user info", data);

    // Formik setup
    const formik = useFormik({
        initialValues: {
            destination: null,
            days: "",
            budget: "",
            travelers: ""
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            console.log("Trip details:", values);
            setIsSubmitting(true);

            const user = localStorage.getItem("user");
            if (!user) {
                setOpenDialog(true);
                setIsSubmitting(false);
                return; // stop submission when no user
            }

            try {
                // Build a stable destination string to save and to send to generator
                const destinationString =
                    (values.destination && (values.destination.displayName || values.destination.formattedAddress)) ||
                    String(values.destination || "");

                const result = await generateTripPlan({
                    destination: values.destination.displayName || values.destination.formattedAddress,
                    days: values.days,
                    travelerType: values.travelers,
                    budget: values.budget
                });
                console.log("Generated Trip Plan Result:", result);
                const currentTimeAsId = Date.now().toString(); // string ID


                // Persist to Firestore (await the call)
                await setDoc(doc(db, "aitrips", currentTimeAsId), {
                    destination: destinationString,
                    days: values.days,
                    budget: values.budget,
                    travelers: values.travelers,
                    itinerary: result,
                    id: currentTimeAsId,
                    createdAt: new Date().toISOString()
                });
                console.log("Generated Trip Plan:", result);
                navigate(`/view-trip/${currentTimeAsId}`);

            } catch (error) {
                setIsSubmitting(false);
                console.error("Error generating trip plan or saving to DB:", error);
            }
        }
    });

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                {/* Form Section */}
                <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                Tell us your travel preferences
                            </h2>
                            <p className="text-gray-600">
                                Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.
                            </p>
                        </div>

                        <form onSubmit={formik.handleSubmit} className="space-y-8">
                            {/* Destination */}
                            <div>
                                <label className="block text-gray-700 font-semibold mb-3">
                                    What is destination of choice? <span className="text-red-500">*</span>
                                </label>
                                <GoogleInput
                                    destinationData={(placeData) => {
                                        formik.setFieldValue('destination', placeData);
                                        formik.setFieldTouched('destination', true, false);
                                    }}
                                />
                                {formik.touched.destination && formik.errors.destination && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.destination}</p>
                                )}
                                {formik.values.destination && (
                                    <p className="mt-2 text-sm text-green-600">
                                        ✓ Selected: {formik.values.destination.displayName || formik.values.destination.formattedAddress}
                                    </p>
                                )}
                            </div>

                            {/* Duration */}
                            <div>
                                <label className="block text-gray-700 font-semibold mb-3">
                                    How many days are you planning your trip <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="days"
                                    value={formik.values.days}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder="e.g., 7"
                                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${formik.touched.days && formik.errors.days
                                        ? 'border-red-500 focus:border-red-500'
                                        : 'border-gray-300 focus:border-indigo-500'
                                        }`}
                                />
                                {formik.touched.days && formik.errors.days && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.days}</p>
                                )}
                            </div>

                            {/* Budget */}
                            <div>
                                <label className="block text-gray-700 font-semibold mb-3">
                                    What is Your Budget? <span className="text-red-500">*</span>
                                </label>
                                <p className="text-sm text-gray-500 mb-4">
                                    The budget is exclusively allocated for activities and dining purposes.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {[
                                        { id: 'low', label: 'Low', range: '$ ~ 1000 USD', icon: '💰' },
                                        { id: 'medium', label: 'Medium', range: '1000 ~ 2000 USD', icon: '💰💰' },
                                        { id: 'high', label: 'High', range: '2000+ USD', icon: '💰💰💰' }
                                    ].map((option) => (
                                        <button
                                            key={option.id}
                                            type="button"
                                            onClick={() => {
                                                formik.setFieldValue('budget', option.id);
                                                formik.setFieldTouched('budget', true, false);
                                            }}
                                            className={`p-4 border-2 rounded-lg text-center transition-all ${formik.values.budget === option.id
                                                ? 'border-indigo-600 bg-indigo-50'
                                                : formik.touched.budget && formik.errors.budget
                                                    ? 'border-red-300 hover:border-red-400'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                        >
                                            <div className="text-3xl mb-2">{option.icon}</div>
                                            <div className="font-semibold text-gray-900">{option.label}</div>
                                            <div className="text-xs text-gray-500 mt-1">{option.range}</div>
                                        </button>
                                    ))}
                                </div>
                                {formik.touched.budget && formik.errors.budget && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.budget}</p>
                                )}
                            </div>

                            {/* Travelers */}
                            <div>
                                <label className="block text-gray-700 font-semibold mb-3">
                                    Who do you plan on traveling with on your next adventure? <span className="text-red-500">*</span>
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {[
                                        { id: 'solo', label: 'Solo', icon: '🧍' },
                                        { id: 'couple', label: 'Couple', icon: '👫' },
                                        { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
                                        { id: 'friends', label: 'Friends', icon: '👥' }
                                    ].map((option) => (
                                        <button
                                            key={option.id}
                                            type="button"
                                            onClick={() => {
                                                formik.setFieldValue('travelers', option.id);
                                                formik.setFieldTouched('travelers', true, false);
                                            }}
                                            className={`p-4 border-2 rounded-lg text-center transition-all ${formik.values.travelers === option.id
                                                ? 'border-indigo-600 bg-indigo-50'
                                                : formik.touched.travelers && formik.errors.travelers
                                                    ? 'border-red-300 hover:border-red-400'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                        >
                                            <div className="text-3xl mb-2">{option.icon}</div>
                                            <div className="font-semibold text-gray-900 text-sm">{option.label}</div>
                                        </button>
                                    ))}
                                </div>
                                {formik.touched.travelers && formik.errors.travelers && (
                                    <p className="mt-2 text-sm text-red-600">{formik.errors.travelers}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    disabled={isSubmitting}
                                    type="submit"
                                    className={`
                                        w-full py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg
                                        hover:bg-indigo-700 transition-colors shadow-lg cursor-pointer
                                        flex items-center justify-center gap-2
                                        ${isSubmitting ? "disabled:bg-gray-400 disabled:cursor-not-allowed" : ""}
                                    `} >
                                    {isSubmitting ? (
                                        <>
                                            <Spinner className="w-5 h-5" />
                                            <span>Generating...</span>
                                        </>
                                    ) : (
                                        "Generate My Itinerary"
                                    )}
                                </button>

                                {Object.keys(formik.errors).length > 0 && formik.submitCount > 0 && (
                                    <p className="mt-3 text-sm text-red-600 text-center">
                                        Please fill in all required fields before submitting
                                    </p>
                                )}
                            </div>

                        </form>
                    </div>
                </main>
            </div>
            <Dialog open={opendialog} onOpenChange={setOpenDialog}>
                <DialogContent
                    className=" sm:max-w-lg w-[95vw] bg-white border border-gray-200 p-6 " >
                    <DialogHeader>
                        <div
                            className="flex items-center space-x-2 cursor-pointer"
                            onClick={() => navigate("/")}
                        >
                            <MapPin className="w-8 h-8 text-indigo-600" />
                            <span className="text-2xl font-bold text-gray-900">TripAI</span>
                        </div>
                        <DialogDescription className="text-sm text-gray-600 mt-2">
                            <h2 className='font-bold text-lg mt-2'>Sign In with Google</h2>
                            <p>sign in app wiht your google </p>
                            <p>

                                <Button onClick={login}
                                    variant="outline"
                                    className={'bg-black text-white w-100 mt-3 cursor-pointer'}>Sign in with Google</Button>
                            </p>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>

        </>
    );
};

export default CreateTripPage;