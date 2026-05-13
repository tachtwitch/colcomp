import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-netflix-black">
      
      <section className="flex relative items-center justify-center h-screen w-screen flex overflow-hidden">
        
        <div className="absolute inset-0 bg-hero-gradient"></div>
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="z-10 flex items-center justify-center">
          <div className="w-full max-w-md p-8 rounded-2xl shadow-form">
            <h1 className="text-2xl text-white/80 font-bold mb-6 text-center">
              Login
            </h1>
            <LoginForm />
          </div>
        </div>

      </section>
    </div>
  );
}