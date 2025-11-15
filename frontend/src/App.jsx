import React from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import AnalyticsCards from './components/AnalyticsCards';
import { MessageSquare } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
              Feedback Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Share your thoughts and help us improve. Your feedback matters!
          </p>
        </header>

        {/* Analytics Cards */}
        <div className="mb-8 md:mb-12">
          <AnalyticsCards />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Feedback Form - Takes 1 column on mobile, 1 on lg screens */}
          <div className="lg:col-span-1">
            <FeedbackForm />
          </div>

          {/* Feedback Table - Takes 1 column on mobile, 2 on lg screens */}
          <div className="lg:col-span-2">
            <FeedbackTable />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Built with React & shadcn/ui</p>
        </footer>
      </div>
    </div>
  );
}
