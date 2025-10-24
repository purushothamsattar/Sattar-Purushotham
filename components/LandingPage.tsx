import React from 'react';
import CheckIcon from './icons/CheckIcon';
import RocketIcon from './icons/RocketIcon';

interface LandingPageProps {
  onJoinNow: () => void;
}

const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl shadow-purple-500/10 ${className}`}>
        {children}
    </div>
);

const Section: React.FC<{ children: React.ReactNode, id: string, className?: string }> = ({ children, id, className }) => (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
            {children}
        </div>
    </section>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
        {children}
    </h2>
);

const BulletPoint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start space-x-3">
        <div className="flex-shrink-0">
            <CheckIcon className="w-6 h-6 text-green-400 mt-1" />
        </div>
        <span className="text-gray-300 text-lg">{children}</span>
    </li>
);

const Testimonial: React.FC<{ text: string, author: string, role: string, emoji: string }> = ({ text, author, role, emoji }) => (
    <Card className="flex flex-col">
        <p className="text-gray-300 italic flex-grow">"{text}"</p>
        <div className="mt-4 flex items-center">
            <span className="text-2xl mr-3">{emoji}</span>
            <div>
                <p className="font-bold text-white">{author}</p>
                <p className="text-sm text-purple-300">{role}</p>
            </div>
        </div>
    </Card>
);

const LandingPage: React.FC<LandingPageProps> = ({ onJoinNow }) => {
    return (
        <main className="overflow-x-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center py-4 px-4 font-bold text-lg">
                <p>🌟 “Small investment. 🔥Big transformation.💰Create unlimited opportunities tomorrow.”</p>
            </div>
             <div className="pt-20 pb-6 bg-gray-900 text-center">
                <h2 className="text-6xl md:text-8xl font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
                    CREATE<span className="!text-white">.</span>EDIT<span className="!text-white">.</span>DOMINATE
                </h2>
            </div>
            <header className="pb-20 md:pb-32">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
                        <span className="text-white">
                            Turn Your Imagination Into Cinema Using AI
                        </span>
                        <br />
                        <span className="text-3xl md:text-5xl">— No Experience Needed!</span>
                    </h1>
                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mt-6 mb-8">
                        Master the art of AI Avatars, AI Film Making, AI Editing, and Adobe Premiere Pro
                        in a ONE Course — taught completely in <span className="font-semibold text-purple-300">Telugu + English</span>.
                    </p>
                    <div className="inline-block bg-green-500 text-gray-900 font-bold text-2xl px-8 py-4 rounded-xl shadow-lg mb-8">
                        Lifetime Access to : ₹2499/- Only <span className="text-sm">(Limited-Time Offer!)</span>
                    </div>
                    <div>
                         <button onClick={onJoinNow} className="text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full px-12 py-5 transform hover:scale-105 transition-transform duration-300 shadow-2xl shadow-purple-500/40">
                            JOIN NOW FOR ₹2499 <RocketIcon className="inline-block w-6 h-6 ml-2" />
                        </button>
                        <p className="mt-3 text-sm text-gray-400">Limited Seats – Don’t Miss Out!</p>
                    </div>
                </div>
            </header>

            <Section id="why-join">
                <SectionTitle>🔥 Why Join This Course</SectionTitle>
                <Card className="text-center">
                     <p className="text-2xl font-bold mb-4">Future of video creation = AI + Filmmaking + Creativity</p>
                    <div className="grid md:grid-cols-3 gap-8 text-lg text-gray-300">
                       <div>🤖 Learn to create AI talking avatars & character videos</div>
                       <div>🎬 Build AI-generated short films, YouTube videos, and cinematic ads</div>
                       <div>💡 Edit like a pro using Adobe Premiere Pro — even if you’re a beginner</div>
                    </div>
                </Card>
            </section>

            <Section id="what-you-learn" className="bg-gray-800">
                <SectionTitle>🎯 What You’ll Learn</SectionTitle>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-700">
                            <tr>
                                <th className="p-4 text-lg font-semibold text-purple-300 rounded-tl-lg">Week</th>
                                <th className="p-4 text-lg font-semibold text-purple-300">Module</th>
                                <th className="p-4 text-lg font-semibold text-purple-300 rounded-tr-lg">Highlights</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-700">
                                <td className="p-4 align-top font-bold">Week 1</td>
                                <td className="p-4 align-top font-semibold">AI Avatar Film Making</td>
                                <td className="p-4 align-top text-gray-300">Create and animate your own speaking avatars with cloned voice & expressions</td>
                            </tr>
                             <tr className="border-b border-gray-700">
                                <td className="p-4 align-top font-bold">Week 2</td>
                                <td className="p-4 align-top font-semibold">AI Editing Tools</td>
                                <td className="p-4 align-top text-gray-300">Auto-cut, background cleanup, AI color correction, and scene automation</td>
                            </tr>
                             <tr className="border-b border-gray-700">
                                <td className="p-4 align-top font-bold">Week 3</td>
                                <td className="p-4 align-top font-semibold">AI Filmmaking</td>
                                <td className="p-4 align-top text-gray-300">Convert scripts into cinematic visuals using tools like Runway, Pika Labs, Kaiber</td>
                            </tr>
                            <tr>
                                <td className="p-4 align-top font-bold">Week 4</td>
                                <td className="p-4 align-top font-semibold">Adobe Premiere Pro Mastery</td>
                                <td className="p-4 align-top text-gray-300">Master editing, cinematic color grading, transitions, sound design & export formats</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
            
            <Section id="outcomes">
                <SectionTitle>💥 After This Course You Can</SectionTitle>
                 <Card>
                    <ul className="space-y-4">
                        <BulletPoint>Create AI-powered short films, ads & reels</BulletPoint>
                        <BulletPoint>Work as a freelance AI video creator or editor</BulletPoint>
                        <BulletPoint>Build viral video content for YouTube & brands</BulletPoint>
                        <BulletPoint>Combine AI storytelling + Premiere Pro to create professional videos</BulletPoint>
                    </ul>
                </Card>
            </section>

            <Section id="bonuses" className="bg-gray-800">
                 <SectionTitle>🎁 You’ll Also Get (FREE Bonuses)</SectionTitle>
                 <div className="grid md:grid-cols-2 gap-6 text-center">
                    <Card>🎬 Access to 20+ AI Tools for filmmaking & editing</Card>
                    <Card>🎨 Editable templates for ads, reels & cinematic videos</Card>
                    <Card>🗣️ Voice cloning + AI Avatar setup guide</Card>
                    <Card>🏆 Course completion certificate + lifetime creative community access</Card>
                 </div>
            </section>

             <Section id="testimonials">
                <SectionTitle>💬 What Students Say</SectionTitle>
                <div className="grid md:grid-cols-3 gap-6">
                    <Testimonial text="I made my first AI short film within 2 weeks — in Telugu! The mentor explained everything so clearly." author="Ravi" role="Content Creator" emoji="🎥"/>
                    <Testimonial text="AI Avatar + Adobe Premiere combo changed my editing style completely." author="Pooja" role="Freelancer" emoji="🔥"/>
                    <Testimonial text="This Telugu course gave me confidence to create videos professionally." author="Arjun" role="YouTuber" emoji="🚀"/>
                </div>
            </section>

            <Section id="details" className="bg-gray-800">
                 <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-purple-300">📅 Course Details</h3>
                        <ul className="space-y-2 text-lg text-gray-300">
                            <li><span className="font-semibold">🕐 Duration:</span> 1 Month (30 Live Classes)</li>
                            <li><span className="font-semibold">🌐 Language:</span> Telugu + English (Bilingual)</li>
                            <li><span className="font-semibold">💻 Format:</span> Live + Practical Sessions</li>
                            <li><span className="font-semibold">🎓 Outcome:</span> Certificate + Portfolio Creation</li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-2xl font-bold mb-4 text-purple-300">💎 Who Is This For</h3>
                        <ul className="space-y-2 text-lg text-gray-300 list-disc list-inside">
                            <li>Beginners who want to start a career in AI filmmaking or editing</li>
                            <li>YouTubers, creators, freelancers, and ad makers</li>
                            <li>Anyone who want to make cinematic Telugu content using AI tools</li>
                        </ul>
                    </div>
                </div>
            </section>

            <footer className="py-20 bg-gradient-to-t from-gray-900 to-gray-800">
                 <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-extrabold text-yellow-300">⚡ Limited-Time Offer</h2>
                    <p className="text-5xl font-black my-4">Course Fee: ₹2499/- Only</p>
                    <p className="text-lg text-gray-300 mb-8">Offer valid for first 50 students only! Next batch starting soon!</p>
                     <button onClick={onJoinNow} className="text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full px-12 py-5 transform hover:scale-105 transition-transform duration-300 shadow-2xl shadow-purple-500/40">
                        ENROLL BEFORE SEATS FILL UP! <RocketIcon className="inline-block w-6 h-6 ml-2" />
                    </button>
                 </div>
            </footer>
        </main>
    );
};

export default LandingPage;