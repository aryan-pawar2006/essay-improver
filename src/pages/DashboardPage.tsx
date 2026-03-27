import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, LogOut, Send, Copy, Check, FileText, Lightbulb, Trophy, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

interface EssayResult {
  corrected: string;
  improved: string;
  suggestions: string[];
  score: number;
}

const tabs = [
  { id: 'improved', label: 'Improved Essay', icon: FileText },
  { id: 'corrections', label: 'Corrections', icon: AlertCircle },
  { id: 'suggestions', label: 'Suggestions', icon: Lightbulb },
  { id: 'score', label: 'Score', icon: Trophy },
];

const DashboardPage = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [essay, setEssay] = useState('');
  const [result, setResult] = useState<EssayResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('improved');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    if (!essay.trim() || essay.trim().length < 20) {
      toast({ title: 'Too short', description: 'Please enter at least 20 characters.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('improve-essay', {
        body: { essay },
      });

      if (error) throw error;
      setResult(data);
      setActiveTab('improved');
    } catch (err: any) {
      toast({ title: 'Error', description: err.message || 'Failed to improve essay', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-accent';
    if (score >= 60) return 'text-yellow-500';
    return 'text-destructive';
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      {/* Navbar */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg text-foreground">AI Essay Improver</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Logout</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* Left - Input */}
          <div className="clean-card p-6 flex flex-col">
            <h2 className="font-bold text-xl mb-1 text-foreground">Your Essay</h2>
            <p className="text-muted-foreground text-sm mb-4">Paste or type your essay below</p>

            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Start typing or paste your essay here..."
              className="flex-1 min-h-[300px] w-full rounded-xl bg-background border border-border p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm leading-relaxed"
            />

            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-muted-foreground">
                {essay.length} characters · {essay.trim().split(/\s+/).filter(Boolean).length} words
              </span>
              <Button
                variant="hero"
                size="lg"
                onClick={handleSubmit}
                disabled={loading || essay.trim().length < 20}
              >
                {loading ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Improving...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Improve Essay
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right - Results */}
          <div className="clean-card p-6 flex flex-col">
            <h2 className="font-bold text-xl mb-4 text-foreground">Results</h2>

            {/* Tabs */}
            <div className="flex gap-1 mb-4 border-b border-border overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 -mb-px ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 overflow-auto">
              <AnimatePresence mode="wait">
                {!result && !loading ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-16"
                  >
                    <Sparkles className="h-12 w-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">Submit an essay to see AI improvements</p>
                  </motion.div>
                ) : loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full py-16"
                  >
                    <motion.div
                      className="w-10 h-10 rounded-full border-3 border-muted border-t-primary"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <p className="text-muted-foreground mt-6 font-medium">Analyzing your essay...</p>
                    <p className="text-muted-foreground/60 text-sm mt-1">This may take a few seconds</p>
                  </motion.div>
                ) : result ? (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'improved' && (
                      <div>
                        <div className="flex justify-end mb-2">
                          <Button variant="ghost" size="sm" onClick={() => handleCopy(result.improved)}>
                            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            {copied ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                        <p className="text-foreground leading-relaxed text-sm whitespace-pre-wrap">{result.improved}</p>
                      </div>
                    )}

                    {activeTab === 'corrections' && (
                      <div>
                        <div className="flex justify-end mb-2">
                          <Button variant="ghost" size="sm" onClick={() => handleCopy(result.corrected)}>
                            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            {copied ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                        <p className="text-foreground leading-relaxed text-sm whitespace-pre-wrap">{result.corrected}</p>
                      </div>
                    )}

                    {activeTab === 'suggestions' && (
                      <ul className="space-y-3">
                        {result.suggestions.map((s, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="flex gap-3 p-3 rounded-xl bg-muted/50 border border-border"
                          >
                            <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <span className="text-sm text-foreground">{s}</span>
                          </motion.li>
                        ))}
                      </ul>
                    )}

                    {activeTab === 'score' && (
                      <div className="flex flex-col items-center justify-center py-8">
                        <motion.div
                          className="relative w-36 h-36 flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200 }}
                        >
                          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="42" stroke="hsl(var(--border))" strokeWidth="8" fill="none" />
                            <motion.circle
                              cx="50" cy="50" r="42"
                              stroke="hsl(var(--primary))"
                              strokeWidth="8"
                              fill="none"
                              strokeLinecap="round"
                              strokeDasharray={`${2 * Math.PI * 42}`}
                              initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                              animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - result.score / 100) }}
                              transition={{ duration: 1.5, ease: 'easeOut' }}
                            />
                          </svg>
                          <span className={`text-4xl font-bold ${getScoreColor(result.score)}`}>
                            {result.score}
                          </span>
                        </motion.div>
                        <p className="text-muted-foreground mt-4 text-sm">Writing Quality Score</p>
                        <p className="text-xs text-muted-foreground/60 mt-1">
                          {result.score >= 80 ? 'Excellent writing!' : result.score >= 60 ? 'Good, with room for improvement.' : 'Needs significant improvement.'}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
