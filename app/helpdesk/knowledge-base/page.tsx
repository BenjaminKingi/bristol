
'use client';

import { useState } from 'react';
import StaffHeader from '../../components/StaffHeader';
import Link from 'next/link';

export default function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories', count: 24 },
    { id: 'it-support', name: 'IT Support', count: 8 },
    { id: 'facilities', name: 'Facilities', count: 6 },
    { id: 'medical-equipment', name: 'Medical Equipment', count: 5 },
    { id: 'security', name: 'Security', count: 3 },
    { id: 'general', name: 'General', count: 2 }
  ];

  const articles = [
    {
      id: 1,
      title: 'How to Reset Your Computer Password',
      category: 'it-support',
      description: 'Step-by-step guide to reset your workstation password when locked out.',
      views: 245,
      helpful: 89,
      lastUpdated: '2024-01-10',
      tags: ['password', 'login', 'computer'],
      difficulty: 'Easy'
    },
    {
      id: 2,
      title: 'Printer Troubleshooting Guide',
      category: 'it-support',
      description: 'Common printer issues and solutions for all nursing stations.',
      views: 189,
      helpful: 76,
      lastUpdated: '2024-01-08',
      tags: ['printer', 'paper jam', 'toner'],
      difficulty: 'Easy'
    },
    {
      id: 3,
      title: 'Medical Equipment Calibration Schedule',
      category: 'medical-equipment',
      description: 'When and how to request calibration for medical devices.',
      views: 156,
      helpful: 92,
      lastUpdated: '2024-01-12',
      tags: ['calibration', 'maintenance', 'schedule'],
      difficulty: 'Medium'
    },
    {
      id: 4,
      title: 'HVAC Temperature Control Issues',
      category: 'facilities',
      description: 'How to report and troubleshoot heating and cooling problems.',
      views: 134,
      helpful: 68,
      lastUpdated: '2024-01-05',
      tags: ['temperature', 'hvac', 'comfort'],
      difficulty: 'Easy'
    },
    {
      id: 5,
      title: 'Network Connectivity Problems',
      category: 'it-support',
      description: 'Diagnosing and resolving internet and network connection issues.',
      views: 198,
      helpful: 84,
      lastUpdated: '2024-01-14',
      tags: ['network', 'wifi', 'internet'],
      difficulty: 'Medium'
    },
    {
      id: 6,
      title: 'Emergency Communication Systems',
      category: 'security',
      description: 'How to use emergency phones and alert systems throughout the hospital.',
      views: 87,
      helpful: 95,
      lastUpdated: '2024-01-11',
      tags: ['emergency', 'communication', 'safety'],
      difficulty: 'Easy'
    },
    {
      id: 7,
      title: 'Elevator Maintenance Reporting',
      category: 'facilities',
      description: 'Proper procedures for reporting elevator issues and safety concerns.',
      views: 76,
      helpful: 88,
      lastUpdated: '2024-01-09',
      tags: ['elevator', 'maintenance', 'safety'],
      difficulty: 'Easy'
    },
    {
      id: 8,
      title: 'Software Installation Requests',
      category: 'it-support',
      description: 'How to request new software or updates for your workstation.',
      views: 112,
      helpful: 72,
      lastUpdated: '2024-01-13',
      tags: ['software', 'installation', 'updates'],
      difficulty: 'Medium'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const popularArticles = articles.sort((a, b) => b.views - a.views).slice(0, 5);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Knowledge Base</h1>
          </div>
          <p className="text-gray-600">Find answers to common questions and troubleshooting guides</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="relative">
            <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
            <input
              type="text"
              placeholder="Search articles, guides, and solutions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Articles */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Popular</h3>
              <div className="space-y-3">
                {popularArticles.map((article, index) => (
                  <div key={article.id} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/helpdesk/knowledge-base/${article.id}`} className="cursor-pointer">
                        <h4 className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2">
                          {article.title}
                        </h4>
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">{article.views} views</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {searchQuery ? `Search Results for "${searchQuery}"` : 'All Articles'}
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8">
                  <option>Most Relevant</option>
                  <option>Most Popular</option>
                  <option>Recently Updated</option>
                  <option>Most Helpful</option>
                </select>
              </div>
            </div>

            {/* Articles Grid */}
            <div className="space-y-6">
              {filteredArticles.map((article) => (
                <div key={article.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <Link href={`/helpdesk/knowledge-base/${article.id}`} className="cursor-pointer">
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-2">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mb-3">{article.description}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ml-4 ${getDifficultyColor(article.difficulty)}`}>
                      {article.difficulty}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.map((tag) => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        {article.views} views
                      </span>
                      <span className="flex items-center">
                        <i className="ri-thumb-up-line mr-1"></i>
                        {article.helpful}% helpful
                      </span>
                    </div>
                    <span>Updated {article.lastUpdated}</span>
                  </div>
                </div>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <i className="ri-file-search-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-600">Try adjusting your search terms or browse different categories.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Can't find what you're looking for?</h3>
            <p className="text-gray-600 mb-4">Our IT support team is here to help you with any technical issues.</p>
            <div className="flex justify-center space-x-4">
              <Link href="/helpdesk" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer">
                Create Support Ticket
              </Link>
              <Link href="/helpdesk/contact" className="bg-white text-blue-600 border border-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors cursor-pointer">
                Contact IT Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
