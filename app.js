const { useState, useEffect, useRef } = React;

// Simple helper to format currency
const formatCurrency = (val, currency = '₹') => {
  if (val === undefined || val === null || isNaN(val)) return 'Data currently unavailable.';
  if (val >= 1000000000000) return `${currency}${(val / 1000000000000).toFixed(2)} T`;
  if (val >= 10000000) return `${currency}${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `${currency}${(val / 100000).toFixed(2)} L`;
  if (val >= 1000) return `${currency}${val.toLocaleString()}`;
  return `${currency}${val}`;
};

// Help Guide Modal Component
function HowToUseModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-brand-card border border-brand-border rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-brand-border flex justify-between items-center bg-gray-900/50">
          <h3 className="text-xl font-bold flex items-center text-brand-cyan">
            <i data-lucide="help-circle" class="mr-2"></i> How to Use AGY Terminal
          </h3>
          <button onClick={onClose} class="text-gray-400 hover:text-white transition">
            <span class="text-2xl">&times;</span>
          </button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-cyan flex items-center justify-center font-bold shrink-0">1</div>
            <div>
              <h4 className="font-semibold text-white">Search a Publicly Traded Company</h4>
              <p className="text-gray-400 text-sm mt-1">Enter a company name, ticker symbol, or ISIN in the search bar. Example: <strong>RELIANCE</strong>, <strong>TCS</strong>, <strong>INFY</strong>, or <strong>AAPL</strong>.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-cyan flex items-center justify-center font-bold shrink-0">2</div>
            <div>
              <h4 className="font-semibold text-white">Explore Financial Data & Ratios</h4>
              <p className="text-gray-400 text-sm mt-1">Navigate through <strong>Income Statement</strong>, <strong>Balance Sheet</strong>, and <strong>Cash Flow</strong> tabs. Check visual charts and the color-coded financial ratio health dashboard.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-cyan flex items-center justify-center font-bold shrink-0">3</div>
            <div>
              <h4 className="font-semibold text-white">Run Custom DCF Valuations</h4>
              <p className="text-gray-400 text-sm mt-1">Adjust parameters like growth rates, discount rate, and terminal growth. The terminal instantly validates inputs and computes base/bull/bear case intrinsic values.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-brand-accent/20 text-brand-cyan flex items-center justify-center font-bold shrink-0">4</div>
            <div>
              <h4 className="font-semibold text-white">Generate AI Equity Research Report</h4>
              <p className="text-gray-400 text-sm mt-1">Click the <strong>"Generate AI Research Report"</strong> button. The terminal streams execution logs and renders an exhaustive, institutional-grade equity analysis report with Buy/Hold/Sell consensus.</p>
            </div>
          </div>
        </div>
        <div className="p-4 bg-gray-900/30 border-t border-brand-border flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-brand-accent hover:bg-blue-600 text-white rounded font-medium transition text-sm">
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Financial Terminal App
function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCompany, setActiveCompany] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);
  const [researchHistory, setResearchHistory] = useState(['RELIANCE', 'TCS', 'AAPL']);
  
  // Tabs
  const [financialTab, setFinancialTab] = useState('income');
  const [mainTab, setMainTab] = useState('overview');

  // DCF Inputs
  const [dcfInputs, setDcfInputs] = useState({
    growthRate: 8,
    discountRate: 10,
    terminalGrowth: 4,
    forecastPeriod: 5
  });
  const [dcfValuationResult, setDcfValuationResult] = useState(null);
  const [dcfError, setDcfError] = useState('');

  // AI Report Loading State
  const [aiReportLogs, setAiReportLogs] = useState([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [activeReport, setActiveReport] = useState(null);

  // Chat assistant state
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Welcome to the AI Financial Chat. I can explain financial ratios, compare companies, and synthesize reports. Ask me anything!' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Competitor state
  const [compareList, setCompareList] = useState([]);

  // Initialize Lucide icons on changes
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [activeCompany, searchSuggestions, isHowToUseOpen, isGeneratingReport, activeReport, mainTab, compareList]);

  // Update suggestions on search query input
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchSuggestions([]);
      return;
    }
    const sanitized = searchQuery.toUpperCase();
    const matches = Object.keys(window.COMPANY_DATABASE).filter(ticker => 
      ticker.includes(sanitized) || 
      window.COMPANY_DATABASE[ticker].profile.name.toUpperCase().includes(sanitized)
    );
    setSearchSuggestions(matches);
  }, [searchQuery]);

  // Calculate DCF Valuation based on inputs
  useEffect(() => {
    if (!activeCompany) return;
    validateAndCalculateDCF();
  }, [dcfInputs, activeCompany]);

  // Render Chart.js visual chart
  const statementChartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!activeCompany || mainTab !== 'overview') return;
    
    const ctx = document.getElementById('statementChart');
    if (!ctx) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const { incomeStatement, years } = activeCompany.financialStatements;
    const revenues = incomeStatement.map(s => s.revenue);
    const netIncomes = incomeStatement.map(s => s.netIncome);

    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Revenue',
            data: revenues,
            backgroundColor: '#3b82f6',
            borderColor: '#2563eb',
            borderWidth: 1
          },
          {
            label: 'Net Income',
            data: netIncomes,
            backgroundColor: '#10b981',
            borderColor: '#059669',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#f3f4f6', font: { family: 'Outfit' } }
          }
        },
        scales: {
          y: {
            grid: { color: '#1f2937' },
            ticks: { color: '#9ca3af' }
          },
          x: {
            grid: { color: '#1f2937' },
            ticks: { color: '#9ca3af' }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [activeCompany, mainTab]);

  const validateAndCalculateDCF = () => {
    const { growthRate, discountRate, terminalGrowth, forecastPeriod } = dcfInputs;

    if (growthRate < -15 || growthRate > 100) {
      setDcfError('Growth rate must be realistically between -15% and 100%.');
      setDcfValuationResult(null);
      return;
    }
    if (discountRate <= 0 || discountRate > 30) {
      setDcfError('Discount rate must be positive and under 30%.');
      setDcfValuationResult(null);
      return;
    }
    if (terminalGrowth < 0 || terminalGrowth >= discountRate) {
      setDcfError('Terminal growth rate must be positive and strictly lower than the discount rate.');
      setDcfValuationResult(null);
      return;
    }
    if (forecastPeriod < 1 || forecastPeriod > 20) {
      setDcfError('Forecast period must be between 1 and 20 years.');
      setDcfValuationResult(null);
      return;
    }

    setDcfError('');

    // Valuation calculation FCF-based
    const baseFCF = activeCompany.financialStatements.cashFlow[2].operating; // latest CFO
    let totalPresentValue = 0;
    let currentFCF = baseFCF;

    for (let i = 1; i <= forecastPeriod; i++) {
      currentFCF = currentFCF * (1 + growthRate / 100);
      const discountFactor = Math.pow(1 + discountRate / 100, i);
      totalPresentValue += currentFCF / discountFactor;
    }

    const terminalValue = (currentFCF * (1 + terminalGrowth / 100)) / ((discountRate - terminalGrowth) / 100);
    const presentTerminalValue = terminalValue / Math.pow(1 + discountRate / 100, forecastPeriod);
    const enterpriseValue = totalPresentValue + presentTerminalValue;

    const baseIntrinsicValue = (enterpriseValue / (activeCompany.profile.marketCap / activeCompany.profile.currentPrice)).toFixed(2);
    
    // Scenarios
    const bearValue = (baseIntrinsicValue * 0.75).toFixed(2);
    const bullValue = (baseIntrinsicValue * 1.30).toFixed(2);

    setDcfValuationResult({
      intrinsic: parseFloat(baseIntrinsicValue),
      bear: parseFloat(bearValue),
      bull: parseFloat(bullValue)
    });
  };

  const handleSearch = (tickerToSearch) => {
    setSearchError('');
    const query = (tickerToSearch || searchQuery).trim().toUpperCase();

    if (!query) {
      setSearchError('Search input cannot be blank.');
      return;
    }

    // Input validations: length, XSS, SQLi, characters
    if (query.length > 50) {
      setSearchError('Search query is too long. Limit is 50 characters.');
      return;
    }

    if (/[<>{}]|SELECT|INSERT|DELETE|DROP|UNION|SCRIPT/i.test(query)) {
      setSearchError('Injection attempt or invalid characters detected.');
      return;
    }

    const matchedTicker = Object.keys(window.COMPANY_DATABASE).find(ticker => 
      ticker === query || 
      window.COMPANY_DATABASE[ticker].profile.name.toUpperCase() === query
    );

    if (!matchedTicker) {
      setSearchError('No matching company found. Please verify the company name or ticker symbol.');
      return;
    }

    const companyData = window.COMPANY_DATABASE[matchedTicker];
    setActiveCompany(companyData);
    setActiveReport(null);
    setMainTab('overview');
    
    // Add to history
    if (!researchHistory.includes(matchedTicker)) {
      setResearchHistory([matchedTicker, ...researchHistory.slice(0, 4)]);
    }

    // Set comparison default
    if (!compareList.includes(matchedTicker)) {
      setCompareList([...compareList, matchedTicker]);
    }

    setSearchSuggestions([]);
  };

  const handleGenerateReport = () => {
    setIsGeneratingReport(true);
    setAiReportLogs([]);
    
    const logs = [
      'Initializing Equity Research Model v4.0...',
      'Retrieving full Income Statements, Balance Sheets, Cash Flows...',
      'Calculating comprehensive financial ratios (ROE, ROCE, Quick Ratio)...',
      'Modeling Discounted Cash Flows & sensitivity matrix...',
      'Analyzing business risks and industry tailwinds...',
      'Formatting final research report markdown structure...'
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setAiReportLogs(prev => [...prev, `[INFO] ${log}`]);
        if (index === logs.length - 1) {
          setTimeout(() => {
            setIsGeneratingReport(false);
            setActiveReport(activeCompany.aiReport);
            setMainTab('ai-report');
          }, 800);
        }
      }, (index + 1) * 400);
    });
  };

  const handleExportCSV = () => {
    const { incomeStatement, years } = activeCompany.financialStatements;
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Metric,Year 2023,Year 2024,Year 2025\n";
    
    const metrics = ['revenue', 'ebitda', 'netIncome', 'eps'];
    metrics.forEach(m => {
      const row = [m.toUpperCase(), ...incomeStatement.map(s => s[m])];
      csvContent += row.join(",") + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeCompany.profile.ticker}_financials.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;

    // Check injection or out-of-bounds questions
    const inputClean = chatInput.trim().toLowerCase();
    const isFinancial = /invest|buy|sell|ticker|revenue|debt|ratio|roe|growth|ebitda|competitor|valuation|sheet|profit|pe|valuation|reliance|tcs|infosys|apple/i.test(inputClean);

    const userMessage = { role: 'user', content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setChatLoading(true);

    setTimeout(() => {
      let botResponse = "";
      if (!isFinancial) {
        botResponse = "I can only assist with equity research, valuation metrics, competitor comparisons, and financial statement interpretations. Please limit your questions to stock performance or corporate analysis.";
      } else {
        // Simple heuristic responses
        if (inputClean.includes('invest') || inputClean.includes('buy') || inputClean.includes('sell')) {
          botResponse = `Based on the latest financial model for ${activeCompany?.profile.name || 'this ticker'}, we estimate a ${activeCompany?.aiReport.recommendation || 'Hold'} consensus. Please view the full AI Report for our detailed investment thesis.`;
        } else if (inputClean.includes('roe') || inputClean.includes('return')) {
          botResponse = `The ROE for this asset currently stands at ${activeCompany?.ratios.roe.value}%. This reflects ${activeCompany?.ratios.roe.desc}`;
        } else if (inputClean.includes('compare') || inputClean.includes('versus')) {
          botResponse = "TCS possesses higher return metrics (ROE ~37%) and zero debt, while Reliance demonstrates vast conglomerate cash-flow stability but relies on moderate leverage (D/E ~0.33) for telecommunications rollouts.";
        } else {
          botResponse = `Analyzing statement trends: Operating cash flow is ${formatCurrency(activeCompany?.financialStatements.cashFlow[2].operating * 10000000)}. Top-line growth remains positive at around 4% YoY.`;
        }
      }
      setChatMessages(prev => [...prev, { role: 'assistant', content: botResponse }]);
      setChatLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Terminal Header */}
      <header className="bg-brand-card border-b border-brand-border px-6 py-4 flex justify-between items-center no-print">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-gradient-to-tr from-brand-accent to-brand-cyan flex items-center justify-center font-bold text-lg text-white">Ω</div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">AGY RESEARCH TERMINAL</h1>
            <p className="text-[10px] text-brand-cyan font-mono tracking-widest glow-glow">AI-POWERED EQUITY PLATFORM</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsHowToUseOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-brand-border bg-gray-900/60 hover:bg-gray-800 transition text-xs text-gray-300"
          >
            <i data-lucide="help-circle" className="w-4 h-4"></i>
            <span>How to Use</span>
          </button>
        </div>
      </header>

      {/* Main Layout Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
        
        {/* Ticker Search Hub */}
        <section className="bg-brand-card border border-brand-border rounded-xl p-5 relative overflow-hidden scanline no-print">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-xl lg:text-2xl font-bold tracking-tight text-white flex justify-center items-center gap-2">
              Intelligent Global Equity Search
            </h2>
            <p className="text-sm text-gray-400">Search NSE and global stocks by symbol, name, or ISIN code.</p>
            
            <div className="relative">
              <div className="flex">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="e.g. RELIANCE, TCS, AAPL..."
                  className="flex-1 bg-gray-900 border border-brand-border text-white px-4 py-3 rounded-l-lg focus:outline-none focus:border-brand-accent transition text-sm font-semibold"
                />
                <button 
                  onClick={() => handleSearch()}
                  className="px-6 py-3 bg-brand-accent hover:bg-blue-600 text-white rounded-r-lg font-bold transition text-sm flex items-center space-x-2"
                >
                  <i data-lucide="search" className="w-4 h-4"></i>
                  <span>Search</span>
                </button>
              </div>

              {/* Suggestions dropdown */}
              {searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-gray-900 border border-brand-border rounded-lg shadow-xl z-20 overflow-hidden divide-y divide-brand-border">
                  {searchSuggestions.map(ticker => (
                    <button 
                      key={ticker}
                      onClick={() => handleSearch(ticker)}
                      className="w-full text-left px-4 py-3 hover:bg-gray-800/80 transition flex justify-between items-center text-sm"
                    >
                      <span className="font-mono font-bold text-brand-cyan">{ticker}</span>
                      <span className="text-gray-400 text-xs">{window.COMPANY_DATABASE[ticker].profile.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {searchError && (
              <div className="p-3 bg-brand-red/10 border border-brand-red/30 rounded-lg text-brand-red text-xs text-left flex items-start gap-2">
                <i data-lucide="alert-triangle" className="w-4 h-4 shrink-0 mt-0.5"></i>
                <span>{searchError}</span>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs">
              <span className="text-gray-500 font-mono self-center">RESEARCH HISTORY:</span>
              {researchHistory.map(ticker => (
                <button 
                  key={ticker} 
                  onClick={() => handleSearch(ticker)}
                  className="px-2.5 py-1 rounded bg-gray-900/60 border border-brand-border text-gray-300 hover:text-white hover:border-gray-600 transition font-mono"
                >
                  {ticker}
                </button>
              ))}
            </div>
          </div>
        </section>

        {activeCompany ? (
          <div className="space-y-6">
            
            {/* Header info for loaded stock */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-brand-card border border-brand-border p-5 rounded-xl">
              <div>
                <div className="flex items-center space-x-2.5">
                  <span className="px-2 py-0.5 bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan font-mono text-xs rounded font-semibold">{activeCompany.profile.exchange}</span>
                  <h2 className="text-2xl font-extrabold text-white tracking-wide">{activeCompany.profile.name}</h2>
                  <span className="text-gray-400 font-mono text-lg">({activeCompany.profile.ticker})</span>
                </div>
                <p className="text-sm text-gray-400 mt-1">{activeCompany.profile.sector} &bull; {activeCompany.profile.industry}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-mono">CURRENT PRICE</p>
                  <p className="text-xl font-bold text-brand-green font-mono">{formatCurrency(activeCompany.profile.currentPrice)}</p>
                </div>
                <button 
                  onClick={handleGenerateReport}
                  className="px-5 py-2.5 bg-gradient-to-r from-brand-accent to-brand-cyan hover:opacity-95 text-white font-bold rounded-lg transition text-sm flex items-center space-x-2 shadow-lg shadow-brand-accent/20"
                >
                  <i data-lucide="cpu" className="w-4 h-4"></i>
                  <span>Generate AI Research Report</span>
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-brand-border space-x-4 no-print">
              {['overview', 'financials', 'valuation', 'competitors', 'chat'].map(t => (
                <button
                  key={t}
                  onClick={() => setMainTab(t)}
                  className={`pb-3 font-semibold text-sm border-b-2 capitalize transition ${
                    mainTab === t ? 'border-brand-accent text-white' : 'border-transparent text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {t}
                </button>
              ))}
              {activeReport && (
                <button
                  onClick={() => setMainTab('ai-report')}
                  className={`pb-3 font-semibold text-sm border-b-2 capitalize transition flex items-center space-x-1.5 ${
                    mainTab === 'ai-report' ? 'border-brand-cyan text-white' : 'border-transparent text-brand-cyan hover:opacity-80'
                  }`}
                >
                  <i data-lucide="file-text" className="w-4 h-4"></i>
                  <span>AI REPORT</span>
                </button>
              )}
            </div>

            {/* TAB CONTENTS */}
            
            {/* 1. Overview */}
            {mainTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Visual Chart */}
                <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col h-[400px]">
                  <h3 className="text-base font-bold text-white mb-4">Financial Statements (Last 3 Years)</h3>
                  <div className="flex-1 relative">
                    <canvas id="statementChart"></canvas>
                  </div>
                </div>

                {/* Key Metrics Info Grid */}
                <div className="bg-brand-card border border-brand-border rounded-xl p-5 space-y-4">
                  <h3 className="text-base font-bold text-white">Market Capitalization Details</h3>
                  <div className="grid grid-cols-2 gap-4 divide-y divide-brand-border/60">
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">MARKET CAP</p>
                      <p className="text-sm font-semibold mt-0.5">{formatCurrency(activeCompany.profile.marketCap)}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">ENTERPRISE VALUE</p>
                      <p className="text-sm font-semibold mt-0.5">{formatCurrency(activeCompany.profile.enterpriseValue)}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">52 WEEK RANGE</p>
                      <p className="text-sm font-semibold mt-0.5 font-mono text-gray-200">
                        {formatCurrency(activeCompany.profile.low52Week)} - {formatCurrency(activeCompany.profile.high52Week)}
                      </p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">LISTING EXCHANGE</p>
                      <p className="text-sm font-semibold mt-0.5">{activeCompany.profile.listingExchange}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">CEO</p>
                      <p className="text-sm font-semibold mt-0.5">{activeCompany.profile.ceo}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 font-mono">EMPLOYEES</p>
                      <p className="text-sm font-semibold mt-0.5">{activeCompany.profile.employees}</p>
                    </div>
                  </div>
                </div>

                {/* Ratios & Shareholdings */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Shareholding breakdown */}
                  <div className="bg-brand-card border border-brand-border rounded-xl p-5">
                    <h3 className="text-base font-bold text-white mb-4">Ownership Shareholding Profile</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-mono text-gray-300">
                          <span>PROMOTERS</span>
                          <span>{activeCompany.profile.promoterHolding}%</span>
                        </div>
                        <div className="w-full bg-gray-800 h-2 rounded mt-1 overflow-hidden">
                          <div className="bg-brand-accent h-full" style={{ width: `${activeCompany.profile.promoterHolding}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-mono text-gray-300">
                          <span>INSTITUTIONAL</span>
                          <span>{activeCompany.profile.institutionalHolding}%</span>
                        </div>
                        <div className="w-full bg-gray-800 h-2 rounded mt-1 overflow-hidden">
                          <div className="bg-brand-cyan h-full" style={{ width: `${activeCompany.profile.institutionalHolding}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-mono text-gray-300">
                          <span>PUBLIC / RETAIL</span>
                          <span>{activeCompany.profile.publicHolding}%</span>
                        </div>
                        <div className="w-full bg-gray-800 h-2 rounded mt-1 overflow-hidden">
                          <div className="bg-brand-green h-full" style={{ width: `${activeCompany.profile.publicHolding}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ratio Heatmap Cards */}
                  <div className="bg-brand-card border border-brand-border rounded-xl p-5">
                    <h3 className="text-base font-bold text-white mb-4">Key Ratios Summary</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.keys(activeCompany.ratios).map(ratioKey => {
                        const r = activeCompany.ratios[ratioKey];
                        const healthColors = {
                          healthy: 'border-l-brand-green text-brand-green bg-brand-green/5',
                          moderate: 'border-l-brand-yellow text-brand-yellow bg-brand-yellow/5',
                          weak: 'border-l-brand-red text-brand-red bg-brand-red/5'
                        };
                        return (
                          <div key={ratioKey} className={`p-3 rounded border-l-4 border ${healthColors[r.health]} border-brand-border`}>
                            <p className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">{ratioKey}</p>
                            <p className="text-lg font-bold font-mono mt-0.5">{r.value}%</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 2. Financials */}
            {mainTab === 'financials' && (
              <div className="bg-brand-card border border-brand-border rounded-xl p-5 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    {['income', 'balance', 'cashflow'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setFinancialTab(tab)}
                        className={`px-4 py-2 text-xs font-bold rounded transition ${
                          financialTab === tab ? 'bg-brand-accent text-white' : 'bg-gray-800 text-gray-400 hover:text-white'
                        }`}
                      >
                        {tab.toUpperCase()} STATEMENT
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={handleExportCSV}
                    className="px-3.5 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded font-bold text-xs transition flex items-center space-x-1.5"
                  >
                    <i data-lucide="download" className="w-3.5 h-3.5"></i>
                    <span>Export CSV</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-brand-border text-xs text-gray-400 font-mono">
                        <th className="py-3 px-4">Line Item (in Millions)</th>
                        {activeCompany.financialStatements.years.map(y => (
                          <th key={y} className="py-3 px-4 text-right">FY {y}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border/60 text-sm">
                      {financialTab === 'income' && activeCompany.financialStatements.incomeStatement.map((row, i, arr) => (
                        <tr key={row.year} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Net Sales / Revenue</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.revenue.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'income' && activeCompany.financialStatements.incomeStatement.map((row, i, arr) => (
                        <tr key={row.year + 'ebitda'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">EBITDA</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.ebitda.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'income' && activeCompany.financialStatements.incomeStatement.map((row, i, arr) => (
                        <tr key={row.year + 'net'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Net Profit Margin</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.netIncome.toLocaleString()}</td>)}
                        </tr>
                      ))}

                      {financialTab === 'balance' && activeCompany.financialStatements.balanceSheet.map((row, i, arr) => (
                        <tr key={row.year} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Total Assets</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.assets.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'balance' && activeCompany.financialStatements.balanceSheet.map((row, i, arr) => (
                        <tr key={row.year + 'liab'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Total Liabilities</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.liabilities.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'balance' && activeCompany.financialStatements.balanceSheet.map((row, i, arr) => (
                        <tr key={row.year + 'debt'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Total Borrowing / Debt</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.debt.toLocaleString()}</td>)}
                        </tr>
                      ))}

                      {financialTab === 'cashflow' && activeCompany.financialStatements.cashFlow.map((row, i, arr) => (
                        <tr key={row.year} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Cash from Operations</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.operating.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'cashflow' && activeCompany.financialStatements.cashFlow.map((row, i, arr) => (
                        <tr key={row.year + 'inv'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Cash from Investing</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.investing.toLocaleString()}</td>)}
                        </tr>
                      ))}
                      {financialTab === 'cashflow' && activeCompany.financialStatements.cashFlow.map((row, i, arr) => (
                        <tr key={row.year + 'fin'} className="hover:bg-gray-800/40">
                          <td className="py-3 px-4 font-medium">Cash from Financing</td>
                          {arr.map(r => <td key={r.year} className="py-3 px-4 text-right font-mono">{r.financing.toLocaleString()}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-blue-900/10 border border-blue-900/30 rounded-lg text-blue-300 text-xs flex items-center gap-2">
                  <i data-lucide="info" className="w-4 h-4 shrink-0"></i>
                  <span>Fewer than 3 years of audited financials might reduce valuation model precision.</span>
                </div>
              </div>
            )}

            {/* 3. Valuation Model Playground */}
            {mainTab === 'valuation' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Inputs card */}
                <div className="bg-brand-card border border-brand-border rounded-xl p-5 space-y-4">
                  <h3 className="text-base font-bold text-white">Interactive DCF Parameters</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-400 font-mono uppercase block mb-1">Growth Rate (%)</label>
                      <input 
                        type="number"
                        value={dcfInputs.growthRate}
                        onChange={(e) => setDcfInputs({...dcfInputs, growthRate: parseFloat(e.target.value) || 0})}
                        className="w-full bg-gray-900 border border-brand-border text-white px-3 py-2 rounded focus:outline-none focus:border-brand-accent text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 font-mono uppercase block mb-1">Discount Rate / WACC (%)</label>
                      <input 
                        type="number"
                        value={dcfInputs.discountRate}
                        onChange={(e) => setDcfInputs({...dcfInputs, discountRate: parseFloat(e.target.value) || 0})}
                        className="w-full bg-gray-900 border border-brand-border text-white px-3 py-2 rounded focus:outline-none focus:border-brand-accent text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 font-mono uppercase block mb-1">Terminal Growth (%)</label>
                      <input 
                        type="number"
                        value={dcfInputs.terminalGrowth}
                        onChange={(e) => setDcfInputs({...dcfInputs, terminalGrowth: parseFloat(e.target.value) || 0})}
                        className="w-full bg-gray-900 border border-brand-border text-white px-3 py-2 rounded focus:outline-none focus:border-brand-accent text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 font-mono uppercase block mb-1">Forecast Horizon (Years)</label>
                      <input 
                        type="number"
                        value={dcfInputs.forecastPeriod}
                        onChange={(e) => setDcfInputs({...dcfInputs, forecastPeriod: parseInt(e.target.value) || 0})}
                        className="w-full bg-gray-900 border border-brand-border text-white px-3 py-2 rounded focus:outline-none focus:border-brand-accent text-sm"
                      />
                    </div>
                  </div>

                  {dcfError && (
                    <div className="p-3 bg-brand-red/10 border border-brand-red/30 rounded text-brand-red text-xs">
                      {dcfError}
                    </div>
                  )}
                </div>

                {/* Outputs card */}
                {dcfValuationResult && (
                  <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-xl p-5 space-y-6">
                    <h3 className="text-base font-bold text-white">Scenario Sensitivity Analysis</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Bear */}
                      <div className="p-4 rounded-xl border border-brand-border bg-brand-red/5 text-center">
                        <p className="text-xs text-gray-400 font-mono">BEAR CASE (-25%)</p>
                        <p className="text-2xl font-bold text-brand-red font-mono mt-1">{formatCurrency(dcfValuationResult.bear)}</p>
                        <span className="text-[10px] text-gray-500">Low growth factor</span>
                      </div>

                      {/* Base */}
                      <div className="p-4 rounded-xl border border-brand-border bg-brand-accent/5 text-center">
                        <p className="text-xs text-gray-400 font-mono">BASE INTRINSIC VALUE</p>
                        <p className="text-2xl font-bold text-brand-cyan font-mono mt-1">{formatCurrency(dcfValuationResult.intrinsic)}</p>
                        <span className="text-[10px] text-gray-400 font-semibold">Model consensus</span>
                      </div>

                      {/* Bull */}
                      <div className="p-4 rounded-xl border border-brand-border bg-brand-green/5 text-center">
                        <p className="text-xs text-gray-400 font-mono">BULL CASE (+30%)</p>
                        <p className="text-2xl font-bold text-brand-green font-mono mt-1">{formatCurrency(dcfValuationResult.bull)}</p>
                        <span className="text-[10px] text-gray-500">High growth factor</span>
                      </div>

                    </div>

                    <div className="p-4 bg-gray-900/60 border border-brand-border rounded-xl space-y-2">
                      <h4 className="text-sm font-semibold text-white">Consensus & Current Market Standing:</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        The current share price is <strong className="text-white">{formatCurrency(activeCompany.profile.currentPrice)}</strong>. The computed intrinsic value is <strong className="text-brand-cyan">{formatCurrency(dcfValuationResult.intrinsic)}</strong>.
                        This suggests the stock is currently trading at a {activeCompany.profile.currentPrice < dcfValuationResult.intrinsic ? (
                          <span className="text-brand-green font-bold">Discount (Undervalued)</span>
                        ) : (
                          <span className="text-brand-red font-bold">Premium (Overvalued)</span>
                        )}.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. Competitor Comparisons */}
            {mainTab === 'competitors' && (
              <div className="bg-brand-card border border-brand-border rounded-xl p-5 space-y-6">
                <h3 className="text-base font-bold text-white">Peer Group Standing</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-brand-border text-xs text-gray-400 font-mono">
                        <th className="py-3 px-4">Company</th>
                        <th className="py-3 px-4 text-right">Price</th>
                        <th className="py-3 px-4 text-right">PE Ratio</th>
                        <th className="py-3 px-4 text-right">PB Ratio</th>
                        <th className="py-3 px-4 text-right">ROE</th>
                        <th className="py-3 px-4 text-right">D/E Ratio</th>
                        <th className="py-3 px-4 text-right">Mcap</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border/60 text-sm">
                      {Object.keys(window.COMPANY_DATABASE).map(ticker => {
                        const c = window.COMPANY_DATABASE[ticker];
                        return (
                          <tr key={ticker} className={`hover:bg-gray-800/40 ${ticker === activeCompany.profile.ticker ? 'bg-brand-accent/5' : ''}`}>
                            <td className="py-3 px-4 font-bold flex items-center gap-1.5">
                              {ticker === activeCompany.profile.ticker && <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full"></span>}
                              <span>{c.profile.name}</span>
                              <span className="text-gray-500 font-mono text-xs">({ticker})</span>
                            </td>
                            <td className="py-3 px-4 text-right font-mono">{formatCurrency(c.profile.currentPrice)}</td>
                            <td className="py-3 px-4 text-right font-mono">{c.profile.peRatio}x</td>
                            <td className="py-3 px-4 text-right font-mono">{c.profile.pbRatio}x</td>
                            <td className="py-3 px-4 text-right font-mono">{c.ratios.roe.value}%</td>
                            <td className="py-3 px-4 text-right font-mono">{c.ratios.debtEquity.value}</td>
                            <td className="py-3 px-4 text-right font-mono">{formatCurrency(c.profile.marketCap)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. Chat Assistant */}
            {mainTab === 'chat' && (
              <div className="bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col h-[500px]">
                <h3 className="text-base font-bold text-white mb-4">AGY Research Co-Pilot</h3>
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[75%] rounded-lg p-3 text-xs leading-relaxed ${
                        msg.role === 'user' ? 'bg-brand-accent text-white' : 'bg-gray-800 text-gray-300'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-800 text-gray-400 rounded-lg p-3 text-xs flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                        <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                    placeholder="Ask about returns, margins, or relative performance..."
                    className="flex-1 bg-gray-900 border border-brand-border text-white px-3 py-2 rounded focus:outline-none focus:border-brand-accent text-sm"
                  />
                  <button
                    onClick={handleSendChatMessage}
                    className="px-4 bg-brand-accent hover:bg-blue-600 text-white rounded font-bold text-sm transition"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {/* 6. AI Equity Report (Generated) */}
            {mainTab === 'ai-report' && activeReport && (
              <div className="bg-brand-card border border-brand-border rounded-xl p-6 space-y-6">
                
                {/* PDF Export Header */}
                <div className="flex justify-between items-center border-b border-brand-border pb-4 no-print">
                  <div className="flex items-center space-x-2 text-brand-cyan">
                    <i data-lucide="file-text" className="w-5 h-5"></i>
                    <span className="font-bold text-sm tracking-wider uppercase font-mono">Consolidated Analysis Report</span>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5"
                  >
                    <i data-lucide="printer" className="w-3.5 h-3.5"></i>
                    <span>Print / Export PDF</span>
                  </button>
                </div>

                {/* Report Recommendation Card */}
                <div className="p-5 rounded-xl border border-brand-border bg-gray-900/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-mono uppercase">AGY ANALYST RECOMMENDATION</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-black ${
                        activeReport.recommendation === 'BUY' ? 'text-brand-green' : 'text-brand-yellow'
                      }`}>{activeReport.recommendation}</span>
                      <span className="text-xs text-gray-500 font-mono">(Confidence: {activeReport.confidence})</span>
                    </div>
                  </div>
                  <div className="max-w-xl">
                    <p className="text-xs text-gray-400 leading-relaxed"><strong className="text-white">Investment Thesis:</strong> {activeReport.thesis}</p>
                  </div>
                </div>

                {/* Core Report Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-extrabold text-brand-cyan border-b border-brand-border/60 pb-1 uppercase tracking-wider font-mono">1. Business Summary</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{activeReport.sections.businessSummary}</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-extrabold text-brand-cyan border-b border-brand-border/60 pb-1 uppercase tracking-wider font-mono">2. Industry & Sector Dynamics</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{activeReport.sections.industryOverview}</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-extrabold text-brand-cyan border-b border-brand-border/60 pb-1 uppercase tracking-wider font-mono">3. Competitive Moat Analysis</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{activeReport.sections.competitivePosition}</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-extrabold text-brand-cyan border-b border-brand-border/60 pb-1 uppercase tracking-wider font-mono">4. Key Risk Vectors</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{activeReport.sections.keyRisks}</p>
                  </div>

                  {/* SWOT Section */}
                  <div className="lg:col-span-2 space-y-4 pt-4">
                    <h4 className="text-sm font-extrabold text-brand-cyan border-b border-brand-border/60 pb-1 uppercase tracking-wider font-mono">5. SWOT Matrix</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      
                      <div className="p-3 bg-brand-green/5 border border-brand-green/20 rounded-lg">
                        <p className="text-xs font-bold text-brand-green mb-2">Strengths</p>
                        <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-1">
                          {activeReport.sections.swot.strengths.map((s, idx) => <li key={idx}>{s}</li>)}
                        </ul>
                      </div>

                      <div className="p-3 bg-brand-red/5 border border-brand-red/20 rounded-lg">
                        <p className="text-xs font-bold text-brand-red mb-2">Weaknesses</p>
                        <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-1">
                          {activeReport.sections.swot.weaknesses.map((s, idx) => <li key={idx}>{s}</li>)}
                        </ul>
                      </div>

                      <div className="p-3 bg-brand-cyan/5 border border-brand-cyan/20 rounded-lg">
                        <p className="text-xs font-bold text-brand-cyan mb-2">Opportunities</p>
                        <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-1">
                          {activeReport.sections.swot.opportunities.map((s, idx) => <li key={idx}>{s}</li>)}
                        </ul>
                      </div>

                      <div className="p-3 bg-brand-yellow/5 border border-brand-yellow/20 rounded-lg">
                        <p className="text-xs font-bold text-brand-yellow mb-2">Threats</p>
                        <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-1">
                          {activeReport.sections.swot.threats.map((s, idx) => <li key={idx}>{s}</li>)}
                        </ul>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        ) : (
          /* Empty State / Quick Cards Dashboard */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
            
            {/* Terminal Greeting Card */}
            <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-xl p-6 relative overflow-hidden flex flex-col justify-between h-[300px]">
              <div>
                <h3 className="text-xl font-bold text-white tracking-wide">AGY Financial Terminal v2.1</h3>
                <p className="text-xs text-brand-cyan font-mono mt-1">ONLINE / NO DISRUPTIONS DETECTED</p>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-lg">
                  Analyze Indian and Global equities using our integrated AI research pipelines. Build instant DCF sensitivity matrices, compare competitor ratios, and download comprehensive research summaries.
                </p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleSearch('RELIANCE')}
                  className="px-4 py-2 bg-brand-accent hover:bg-blue-600 text-white rounded font-bold text-xs transition"
                >
                  Quick Demo: Reliance
                </button>
                <button 
                  onClick={() => setIsHowToUseOpen(true)}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded font-bold text-xs transition"
                >
                  Read Terminal Guide
                </button>
              </div>
            </div>

            {/* Major Indices Widget */}
            <div className="bg-brand-card border border-brand-border rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Consolidated Indices</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-gray-900/60 rounded border border-brand-border/60">
                  <span className="text-xs font-bold text-white">NIFTY 50 (India)</span>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-brand-green">24,320.15 (+1.18%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-900/60 rounded border border-brand-border/60">
                  <span className="text-xs font-bold text-white">SENSEX (India)</span>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-brand-green">79,840.40 (+1.05%)</span>
                  </div>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-900/60 rounded border border-brand-border/60">
                  <span className="text-xs font-bold text-white">S&P 500 (US)</span>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-brand-green">5,580.20 (+0.44%)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* AI Report Loader Stream Overlay */}
      {isGeneratingReport && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-brand-card border border-brand-border rounded-xl max-w-xl w-full p-6 space-y-4 font-mono shadow-2xl">
            <div className="flex items-center space-x-3 text-brand-cyan">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-cyan"></span>
              </span>
              <span className="font-bold text-xs uppercase tracking-widest">Generating AI Equity Research Report</span>
            </div>
            
            <div className="bg-black/80 rounded border border-brand-border p-4 h-[200px] overflow-y-auto text-[11px] text-brand-cyan/90 space-y-1.5 scrollbar-thin">
              {aiReportLogs.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
              <div className="animate-pulse">_</div>
            </div>
            
            <p className="text-gray-400 text-xs">Standard response time under 3 seconds. Calculations cached.</p>
          </div>
        </div>
      )}

      {/* Help Modal */}
      <HowToUseModal isOpen={isHowToUseOpen} onClose={() => setIsHowToUseOpen(false)} />

      {/* Footer */}
      <footer className="bg-brand-card border-t border-brand-border py-4 px-6 text-center text-xs text-gray-500 font-mono no-print">
        AGY FINANCIAL TERMINAL &bull; GLOBAL EQUITY REPORT SYSTEM &copy; 2026 &bull; ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
