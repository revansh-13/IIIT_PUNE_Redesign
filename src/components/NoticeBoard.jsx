import { useState } from 'react';
import { Calendar, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import './NoticeBoard.css';

const NoticeBoard = () => {
  const [activeTab, setActiveTab] = useState('All');
  
  const notices = [
    { id: 1, title: 'Final Semester Examination Schedule - May 2026', date: 'Oct 15, 2026', category: 'Exams', important: true },
    { id: 2, title: 'Call for Proposals: Research Grant 2026-II', date: 'Oct 12, 2026', category: 'Research', important: false },
    { id: 3, title: 'IEEE International Conference on AI/ML hosted at IIITP', date: 'Oct 10, 2026', category: 'Events', important: true },
    { id: 4, title: 'Hostel Re-allotment Notice for Sophomores', date: 'Oct 08, 2026', category: 'Circulars', important: false },
    { id: 5, title: 'Placement Drive: Google Summer Internships 2027', date: 'Oct 05, 2026', category: 'Placements', important: true },
    { id: 6, title: 'Annual Cultural Fest: PUKAR 2026 Registration', date: 'Oct 01, 2026', category: 'Events', important: false },
  ];

  const categories = ['All', 'Exams', 'Research', 'Events', 'Placements', 'Circulars'];
  
  const filteredNotices = activeTab === 'All' 
    ? notices 
    : notices.filter(n => n.category === activeTab);

  return (
    <section className="notice-section" id="notices">
      <div className="section-container">
        <div className="notice-header">
          <div className="title-area">
            <h2 className="section-title">Latest Announcements</h2>
            <p>Stay updated with the latest institutional news, events, and circulars.</p>
          </div>
          <div className="search-box">
            <Search size={20} />
            <input type="text" placeholder="Search news and events..." />
          </div>
        </div>

        <div className="notice-controls">
          <div className="tabs">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <button className="secondary-btn filter-btn">
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        <div className="notice-list white-card">
          {filteredNotices.map((notice, idx) => (
            <div key={notice.id} className={`notice-item ${notice.important ? 'important' : ''}`}>
              <div className="notice-date-box">
                <span className="month">{notice.date.split(' ')[0]}</span>
                <span className="day">{notice.date.split(' ')[1].replace(',', '')}</span>
              </div>
              <div className="notice-content">
                <div className="notice-category">
                  {notice.category}
                </div>
                <h3><a href="#">{notice.title}</a></h3>
              </div>
              <div className="notice-action">
                 <ChevronRight size={24} className="arrow-icon"/>
              </div>
            </div>
          ))}
        </div>

        <div className="load-more">
          <button className="primary-btn">View All Announcements</button>
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
