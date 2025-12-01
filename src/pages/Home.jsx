// Landing Page Component
import { MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";


const Home = () => {
    const navigate = useNavigate();

    const goToPlanPage = () => {
        navigate('/create-plan');
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}


            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Discover Your Next Adventure
                        <br />
                        <span className="text-indigo-600">with AI: Personalized Itineraries</span>
                        <br />
                        at Your Fingertips
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
                        Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.
                    </p>

                    <a
                        onClick={goToPlanPage}
                        className="inline-flex items-center cursor-pointer  px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                    >

                        Get's Started
                        <ChevronRight className="ml-2 w-5 h-5" />
                    </a>
                </div>

                {/* Screenshot Placeholder */}
                <div className="mt-20 max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-gray-200">
                        <div className="aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                                <MapPin className="w-20 h-20 text-indigo-400 mx-auto mb-4" />
                                <p className="text-gray-500 text-lg">AI-Powered Trip Planning Interface</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
export default Home;