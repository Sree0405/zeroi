'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, X, Send, User, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProfileCard } from '@/components/profile-card';
import { Tag } from '@/components/tag';
import { GlassCard } from '@/components/glass-card';
import { PageTransition, StaggeredList, StaggeredItem } from '@/components/page-transition';
import { EmptyState } from '@/components/empty-state';
import { searchProfiles, getTrendingSkills } from '@/lib/api';
import { trendingSkills as defaultTrending } from '@/data/skills';
import type { SearchResult } from '@/types';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  results?: SearchResult[];
}

const suggestedQueries = [
  'Find me a React developer with AI experience',
  'Looking for a product designer for a fintech startup',
  'Growth marketer with B2B SaaS background',
  'Full-stack engineer available for contract work'
];

function SearchPageContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [trendingSkills, setTrendingSkills] = useState<string[]>(defaultTrending);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getTrendingSkills().then(res => setTrendingSkills(res.data));
  }, []);

  useEffect(() => {
    // Check for skills param from URL
    const skillsParam = searchParams.get('skills');
    if (skillsParam && messages.length === 0) {
      handleSearch(`Find professionals with ${skillsParam} skills`);
    }
  }, [searchParams]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const extractKeywords = (text: string): string[] => {
    const keywords: string[] = [];
    const lowerText = text.toLowerCase();
    
    // Extract skills mentioned
    trendingSkills.forEach(skill => {
      if (lowerText.includes(skill.toLowerCase())) {
        keywords.push(skill);
      }
    });

    // Extract roles
    if (lowerText.includes('designer')) keywords.push('Product Design');
    if (lowerText.includes('developer') || lowerText.includes('engineer')) keywords.push('React');
    if (lowerText.includes('marketer')) keywords.push('Growth Marketing');
    if (lowerText.includes('full-stack') || lowerText.includes('fullstack')) keywords.push('Node.js');

    return [...new Set(keywords)];
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: searchQuery
    };

    setMessages(prev => [...prev, userMessage]);
    setQuery('');
    setIsSearching(true);

    const keywords = extractKeywords(searchQuery);
    
    // Perform search
    const response = await searchProfiles({
      query: searchQuery,
      skills: keywords.length > 0 ? keywords : undefined,
      sortBy: 'relevance'
    }, 1, 5);

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: response.data.length > 0
        ? `I found ${response.data.length} great matches for you! Here are the top results based on your requirements:`
        : "I couldn't find any exact matches, but here are some similar profiles you might be interested in:",
      results: response.data
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsSearching(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSearch(suggestion);
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Smart Search
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Describe who you&apos;re looking for in natural language
            </p>
          </div>
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearChat}>
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                What are you looking for?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md">
                Tell me about the skills, experience, or type of professional you need.
                I&apos;ll find the best matches for you.
              </p>

              {/* Suggested Queries */}
              <div className="space-y-2 w-full max-w-lg">
                <span className="text-sm text-muted-foreground">Try asking:</span>
                <div className="space-y-2">
                  {suggestedQueries.map((suggestion, index) => (
                    <motion.button
                      key={suggestion}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left p-3 rounded-xl glass hover:bg-card/70 transition-colors text-sm text-foreground"
                    >
                      &ldquo;{suggestion}&rdquo;
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Trending Skills */}
              <div className="mt-8">
                <span className="text-sm text-muted-foreground block mb-3">Trending skills:</span>
                <div className="flex flex-wrap justify-center gap-2">
                  {trendingSkills.map(skill => (
                    <Tag
                      key={skill}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSearch(`Find a ${skill} expert`)}
                      className="cursor-pointer hover:bg-secondary/80"
                    >
                      {skill}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={message.type === 'user' ? 'flex justify-end' : ''}
                >
                  {message.type === 'user' ? (
                    <div className="max-w-[80%] bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3">
                      <p>{message.content}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                        <div className="glass rounded-2xl rounded-bl-md px-4 py-3 max-w-[90%]">
                          <p className="text-foreground">{message.content}</p>
                        </div>
                      </div>

                      {message.results && message.results.length > 0 && (
                        <StaggeredList className="space-y-3 ml-11">
                          {message.results.map((result) => (
                            <StaggeredItem key={result.profile.id}>
                              <ProfileCard
                                profile={result.profile}
                                matchScore={result.matchScore}
                                ZEROIeasons={result.ZEROIeasons}
                                compact
                              />
                            </StaggeredItem>
                          ))}
                        </StaggeredList>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}

              {isSearching && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="glass rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-2 h-2 rounded-full bg-muted-foreground"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="relative">
          <GlassCard padding="sm" className="flex items-center gap-2">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe who you're looking for..."
              className="flex-1 bg-transparent border-0 focus:outline-none text-foreground placeholder:text-muted-foreground"
              disabled={isSearching}
            />
            <Button
              type="submit"
              size="sm"
              disabled={!query.trim() || isSearching}
            >
              <Send className="w-4 h-4" />
            </Button>
          </GlassCard>
        </form>
      </div>
    </PageTransition>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-6" />}>
      <SearchPageContent />
    </Suspense>
  );
}
