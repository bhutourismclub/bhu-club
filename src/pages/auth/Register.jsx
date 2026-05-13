import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SEO } from '../../components/SEO';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { toast } from 'sonner';
import { ArrowRight, Building2, Users, Loader2 } from 'lucide-react';
import { useAuth } from '../../lib/auth';

const Register = () => {
  const [accountType, setAccountType] = useState('user');
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleGoogleRegister = async () => {
    try {
      setLoading(true);
      await loginWithGoogle(accountType);
      toast.success('Successfully created your account!');
      navigate('/admin');
    } catch (error) {
      toast.error('Failed to create account with Google', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 overflow-hidden" data-testid="register-page">
      <SEO pageKey="register" />
      
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/bhu-hero.png" 
          alt="BHU Background" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo Section */}
        <Link to="/" className="flex flex-col items-center justify-center gap-4 mb-12 group transition-all duration-500">
          <div className="p-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl group-hover:bg-white/20 transition-all">
            <img src="/assets/images/logo.png" alt="BHU Tourism Club" className="w-16 h-16 object-contain" />
          </div>
          <div className="text-center">
            <span className="block font-bold text-2xl text-white uppercase tracking-tight drop-shadow-lg">BHU Tourism</span>
            <span className="block text-primary font-bold text-lg uppercase tracking-widest -mt-1 drop-shadow-md">Club</span>
          </div>
        </Link>

        <Card className="border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] border-t-white/20">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-3xl font-bold text-white mb-2">Create Account</CardTitle>
            <CardDescription className="text-stone-300">Join the BHU Tourism leadership community</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Account Type Selection */}
              <div className="space-y-4">
                <Label className="text-white/80 ml-1">I am applying as a...</Label>
                <RadioGroup
                  value={accountType}
                  onValueChange={setAccountType}
                  className="grid grid-cols-2 gap-3"
                >
                  <Label
                    htmlFor="user"
                    className={`flex flex-col items-center text-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all duration-300 ${accountType === 'user'
                      ? 'border-primary bg-primary/20 text-white shadow-[0_0_20px_rgba(255,153,51,0.2)]'
                      : 'border-white/10 bg-white/5 text-stone-400 hover:border-white/20 hover:bg-white/10'
                      }`}
                  >
                    <RadioGroupItem value="user" id="user" className="sr-only" />
                    <Users className={`w-6 h-6 ${accountType === 'user' ? 'text-primary' : 'text-stone-500'}`} />
                    <div>
                      <div className="font-bold text-sm">Student</div>
                      <div className="text-[10px] opacity-60">General Member</div>
                    </div>
                  </Label>
                  <Label
                    htmlFor="entrepreneur"
                    className={`flex flex-col items-center text-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all duration-300 ${accountType === 'entrepreneur'
                      ? 'border-primary bg-primary/20 text-white shadow-[0_0_20px_rgba(255,153,51,0.2)]'
                      : 'border-white/10 bg-white/5 text-stone-400 hover:border-white/20 hover:bg-white/10'
                      }`}
                  >
                    <RadioGroupItem value="entrepreneur" id="entrepreneur" className="sr-only" />
                    <Building2 className={`w-6 h-6 ${accountType === 'entrepreneur' ? 'text-primary' : 'text-stone-500'}`} />
                    <div>
                      <div className="font-bold text-sm">Club Leader</div>
                      <div className="text-[10px] opacity-60">Admin / Manager</div>
                    </div>
                  </Label>
                </RadioGroup>
              </div>

              <Button
                type="button"
                onClick={handleGoogleRegister}
                disabled={loading}
                className="w-full h-14 bg-white text-stone-900 hover:bg-stone-50 border-none shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0 mt-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                ) : (
                  <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                )}
                <span className="font-bold">Sign up with Google</span>
                {!loading && <ArrowRight className="w-4 h-4 ml-2 opacity-50" />}
              </Button>

              <div className="text-center text-sm text-stone-400">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:text-primary/80 font-bold transition-colors">
                  Sign in
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 flex justify-center gap-6 text-xs text-stone-400">
          <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Support</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
