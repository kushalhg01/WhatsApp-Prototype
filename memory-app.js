// WhatsApp Memory - Application Logic

// State Management
const state = {
    currentView: 'memory',
    currentCollection: null,
    searchQuery: '',
    activeFilters: [],
    assistantHistory: []
};

// DOM Elements
const collectionsGrid = document.getElementById('collectionsGrid');
const collectionDetail = document.getElementById('collectionDetail');
const collectionContent = document.getElementById('collectionContent');
const collectionTitle = document.getElementById('collectionTitle');
const collectionCount = document.getElementById('collectionCount');
const memoryTab = document.getElementById('memoryTab');
const assistantChat = document.getElementById('assistantChat');
const assistantMessages = document.getElementById('assistantMessages');
const assistantInput = document.getElementById('assistantInput');
const assistantSend = document.getElementById('assistantSend');
const assistantSuggestions = document.getElementById('assistantSuggestions');
const memorySearch = document.getElementById('memorySearch');
const filterChips = document.getElementById('filterChips');

// Initialize App
function init() {
    renderCollections();
    renderAssistantSuggestions();
    setupEventListeners();
    initializeFilters();
}

// Render Collections
function renderCollections() {
    const { collections } = window.memoryData;

    collectionsGrid.innerHTML = collections.map(collection => `
        <div class="collection-item" data-collection-id="${collection.id}">
            <div class="collection-icon-wrapper" style="background-color: ${collection.color}20; color: ${collection.color}">
                <span class="collection-icon">${collection.icon}</span>
            </div>
            <div class="collection-info">
                <h3 class="collection-title">${collection.name}</h3>
                <p class="collection-description">${collection.description}</p>
            </div>
            <div class="collection-meta">
                <span class="collection-count">${collection.count}</span>
                <svg viewBox="0 0 24 24" width="20" height="20" class="collection-arrow">
                    <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
            </div>
        </div>
    `).join('');
}

// Initialize Filter Chips
function initializeFilters() {
    const { searchFilters } = window.memoryData;

    filterChips.innerHTML = searchFilters.map(filter => `
        <button class="filter-chip ${filter.id === 'all' ? 'active' : ''}" data-filter="${filter.id}">
            <span>${filter.icon}</span>
            <span>${filter.label}</span>
        </button>
    `).join('');
}

// Open Collection Detail
function openCollection(collectionId) {
    const collection = window.memoryData.collections.find(c => c.id === collectionId);
    if (!collection) return;

    state.currentCollection = collection;

    // Update header
    collectionTitle.textContent = collection.name;
    collectionCount.textContent = `${collection.count} items`;

    // Render items
    renderCollectionItems(collection);

    // Show detail view
    memoryTab.classList.remove('active');
    collectionDetail.classList.add('active');
}

// Render Collection Items
function renderCollectionItems(collection) {
    const items = collection.items || [];

    collectionContent.innerHTML = items.map(item => {
        switch (collection.id) {
            case 'places':
                return renderPlaceItem(item);
            case 'documents':
                return renderDocumentItem(item);
            case 'photos':
                return renderPhotoItem(item);
            case 'money':
                return renderMoneyItem(item);
            case 'events':
                return renderEventItem(item);
            case 'recommendations':
                return renderRecommendationItem(item);
            case 'learning':
                return renderLearningItem(item);
            case 'links':
                return renderLinkItem(item);
            case 'saved':
                return renderSavedItem(item);
            default:
                return '';
        }
    }).join('');
}

// Item Renderers
function renderPlaceItem(item) {
    if (!item) return '';
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">📍 ${item.title || 'Untitled Location'}</h4>
                    <p class="item-meta">From ${item.from || 'Unknown'} • ${item.date || 'No date'}</p>
                </div>
                ${item.saved ? '<span style="color: var(--color-saved)">⭐</span>' : ''}
            </div>
            <div class="item-content">
                <p><strong>${item.address || 'No address provided'}</strong></p>
                ${item.context ? `<p style="font-style: italic; margin-top: 8px;">"${item.context}"</p>` : ''}
                ${item.phone ? `<p style="margin-top: 8px;">📞 ${item.phone}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">View in Chat</button>
                ${item.mapLink ? '<button class="action-btn">Get Directions</button>' : ''}
                <button class="action-btn">Save</button>
            </div>
        </div>
    `;
}

function renderDocumentItem(item) {
    if (!item) return '';
    const statusColors = {
        'unpaid': '#FF6B6B',
        'paid': '#51CF66',
        'pending': '#FFA500'
    };

    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">📄 ${item.title || 'Untitled Document'}</h4>
                    <p class="item-meta">From ${item.from || 'Unknown'} • ${item.date || 'No date'}</p>
                </div>
                ${item.status ? `<span style="color: ${statusColors[item.status] || '#999'}; font-weight: 600; text-transform: uppercase; font-size: 11px;">${item.status}</span>` : ''}
            </div>
            <div class="item-content">
                <p><strong>${item.fileName || 'document.pdf'}</strong></p>
                ${item.amount ? `<p style="font-size: 18px; font-weight: 600; color: var(--wa-green); margin-top: 8px;">${item.amount}</p>` : ''}
                ${item.details ? `<p style="margin-top: 8px;">${item.details}</p>` : ''}
                ${item.dueDate ? `<p style="margin-top: 4px; color: var(--text-secondary);">Due: ${item.dueDate}</p>` : ''}
                <p style="margin-top: 8px; color: var(--text-tertiary); font-size: 12px;">${item.fileSize || 'Unknown size'}</p>
            </div>
            <div class="item-actions">
                <button class="action-btn primary">Open File</button>
                <button class="action-btn">Share</button>
                <button class="action-btn">Download</button>
            </div>
        </div>
    `;
}

function renderPhotoItem(item) {
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">📸 ${item.category.charAt(0).toUpperCase() + item.category.slice(1)} Photo</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
            </div>
            <div class="item-content">
                <img src="${item.preview}" alt="${item.caption}" style="width: 100%; border-radius: 8px; margin-bottom: 12px;">
                ${item.caption ? `<p style="font-style: italic;">"${item.caption}"</p>` : ''}
                ${item.tags ? `<p style="margin-top: 8px; color: var(--text-tertiary); font-size: 12px;">#${item.tags.join(' #')}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">View in Chat</button>
                <button class="action-btn">Save</button>
                <button class="action-btn">Share</button>
            </div>
        </div>
    `;
}

function renderMoneyItem(item) {
    const statusIcons = {
        'received': '✅',
        'paid': '💸',
        'pending': '⏳'
    };

    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">${statusIcons[item.status] || '💰'} ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
            </div>
            <div class="item-content">
                <p style="font-size: 24px; font-weight: 700; color: var(--wa-green);">${item.amount}</p>
                <p style="margin-top: 8px;"><strong>${item.method || item.provider}</strong></p>
                ${item.note ? `<p style="margin-top: 8px; font-style: italic;">"${item.note}"</p>` : ''}
                ${item.dueDate ? `<p style="margin-top: 4px; color: var(--text-secondary);">Due: ${item.dueDate}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">View Receipt</button>
                ${item.status === 'pending' ? '<button class="action-btn">Pay Now</button>' : ''}
                <button class="action-btn">Details</button>
            </div>
        </div>
    `;
}

function renderEventItem(item) {
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">📅 ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • Shared ${item.date}</p>
                </div>
                ${item.rsvp ? `<span style="background: var(--wa-green); color: var(--bg-primary); padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;">ATTENDING</span>` : ''}
            </div>
            <div class="item-content">
                <p><strong>📆 ${item.date} at ${item.time}</strong></p>
                <p style="margin-top: 8px;">📍 ${item.location}</p>
                ${item.attendees ? `<p style="margin-top: 8px; color: var(--text-secondary);">${item.attendees} people attending</p>` : ''}
                ${item.notes ? `<p style="margin-top: 8px; font-style: italic;">${item.notes}</p>` : ''}
                ${item.meetingLink ? `<p style="margin-top: 8px; color: var(--wa-green);">🔗 ${item.meetingLink}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">Add to Calendar</button>
                <button class="action-btn">View in Chat</button>
                ${item.meetingLink ? '<button class="action-btn">Join Meeting</button>' : ''}
            </div>
        </div>
    `;
}

function renderRecommendationItem(item) {
    const categoryIcons = {
        'restaurant': '🍴',
        'movie': '🎬',
        'book': '📚',
        'music': '🎵'
    };

    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">${categoryIcons[item.category] || '⭐'} ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
                ${item.saved ? '<span style="color: var(--color-saved)">⭐</span>' : ''}
            </div>
            <div class="item-content">
                <p><strong>${item.type}</strong></p>
                ${item.quote ? `<p style="margin-top: 12px; font-style: italic; color: var(--text-secondary);">${item.quote}</p>` : ''}
                ${item.rating ? `<p style="margin-top: 8px; color: var(--wa-green); font-weight: 600;">⭐ ${item.rating}</p>` : ''}
                ${item.author ? `<p style="margin-top: 8px;">by ${item.author}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">View in Chat</button>
                <button class="action-btn">Save</button>
                <button class="action-btn">Share</button>
            </div>
        </div>
    `;
}

function renderLearningItem(item) {
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">🎓 ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
                ${item.saved ? '<span style="color: var(--color-saved)">⭐</span>' : ''}
            </div>
            <div class="item-content">
                <p><strong>${item.type}</strong></p>
                ${item.topic ? `<p style="margin-top: 8px;">Topic: ${item.topic}</p>` : ''}
                ${item.duration ? `<p style="margin-top: 4px; color: var(--text-secondary);">⏱️ ${item.duration}</p>` : ''}
                ${item.pages ? `<p style="margin-top: 4px; color: var(--text-secondary);">📄 ${item.pages} pages</p>` : ''}
                ${item.professor ? `<p style="margin-top: 8px;">Instructor: ${item.professor}</p>` : ''}
                ${item.level ? `<p style="margin-top: 4px;">Level: ${item.level}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">Open</button>
                <button class="action-btn">View in Chat</button>
                <button class="action-btn">Save</button>
            </div>
        </div>
    `;
}

function renderLinkItem(item) {
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">🔗 ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
                ${item.saved ? '<span style="color: var(--color-saved)">⭐</span>' : ''}
            </div>
            <div class="item-content">
                <p style="color: var(--wa-green); margin-bottom: 8px;">${item.url}</p>
                <p><strong>${item.category}</strong></p>
                ${item.readTime ? `<p style="margin-top: 4px; color: var(--text-secondary);">⏱️ ${item.readTime}</p>` : ''}
                ${item.stars ? `<p style="margin-top: 4px; color: var(--text-secondary);">⭐ ${item.stars} stars</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">Open Link</button>
                <button class="action-btn">View in Chat</button>
                <button class="action-btn">Save</button>
            </div>
        </div>
    `;
}

function renderSavedItem(item) {
    return `
        <div class="item-card">
            <div class="item-header">
                <div>
                    <h4 class="item-title">⭐ ${item.title}</h4>
                    <p class="item-meta">From ${item.from} • ${item.date}</p>
                </div>
            </div>
            <div class="item-content">
                <p>${item.content}</p>
                ${item.note ? `<p style="margin-top: 12px; padding: 12px; background: var(--bg-tertiary); border-radius: 8px; font-style: italic;">💡 Note: ${item.note}</p>` : ''}
                ${item.tags ? `<p style="margin-top: 12px; color: var(--text-tertiary); font-size: 12px;">#${item.tags.join(' #')}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn primary">View in Chat</button>
                <button class="action-btn">Edit Note</button>
                <button class="action-btn">Remove</button>
            </div>
        </div>
    `;
}

// Render Assistant Suggestions
function renderAssistantSuggestions() {
    const { suggestions } = window.memoryData;

    assistantSuggestions.innerHTML = suggestions.map(suggestion => `
        <button class="suggestion-btn" data-suggestion="${suggestion}">
            ${suggestion}
        </button>
    `).join('');
}

// Open Memory Assistant
function openAssistant() {
    memoryTab.classList.remove('active');
    assistantChat.classList.add('active');
}

// Send Assistant Message
function sendAssistantMessage(message) {
    if (!message.trim()) return;

    // Add user message
    addMessageBubble(message, 'user');

    // Clear input
    assistantInput.value = '';

    // Simulate AI response
    setTimeout(() => {
        const response = generateAssistantResponse(message);
        addMessageBubble(response, 'assistant');
    }, 1000);
}

// Add Message Bubble
function addMessageBubble(content, type) {
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${type}`;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    if (typeof content === 'string') {
        messageContent.textContent = content;
    } else {
        messageContent.innerHTML = content;
    }

    bubble.appendChild(messageContent);
    assistantMessages.appendChild(bubble);

    // Scroll to bottom
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

// Perform Search
function performSearch() {
    const query = state.searchQuery;
    const filters = state.activeFilters;

    // If we're viewing a collection, filter its items
    if (state.currentCollection) {
        const filteredItems = filterItems(state.currentCollection.items, query, filters);
        renderFilteredCollectionItems(state.currentCollection, filteredItems);
    } else {
        // Filter collections on the main view
        const filteredCollections = filterCollections(window.memoryData.collections, query, filters);
        renderFilteredCollections(filteredCollections);
    }
}

// Filter collections based on query and filters
function filterCollections(collections, query, filters) {
    if (!query && filters.length === 0) {
        return collections;
    }

    return collections.filter(collection => {
        // Apply type filter
        if (filters.length > 0) {
            const filterMatch = filters.some(f => {
                if (f === 'photos' && collection.id === 'photos') return true;
                if (f === 'documents' && collection.id === 'documents') return true;
                if (f === 'links' && collection.id === 'links') return true;
                if (f === 'locations' && collection.id === 'places') return true;
                if (f === 'payments' && collection.id === 'money') return true;
                return false;
            });
            if (!filterMatch) return false;
        }

        // Apply search query
        if (query) {
            const nameMatch = collection.name.toLowerCase().includes(query);
            const descMatch = collection.description.toLowerCase().includes(query);
            return nameMatch || descMatch;
        }

        return true;
    });
}

// Filter items based on query and filters
function filterItems(items, query, filters) {
    if (!items) return [];
    if (!query && filters.length === 0) {
        return items;
    }

    return items.filter(item => {
        // Apply search query
        if (query) {
            const searchableText = JSON.stringify(item).toLowerCase();
            return searchableText.includes(query);
        }
        return true;
    });
}

// Render filtered collections
function renderFilteredCollections(collections) {
    if (collections.length === 0) {
        collectionsGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h3>No results found</h3>
                <p>Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }

    collectionsGrid.innerHTML = collections.map(collection => `
        <div class="collection-item" data-collection-id="${collection.id}">
            <div class="collection-icon-wrapper" style="background-color: ${collection.color}20; color: ${collection.color}">
                <span class="collection-icon">${collection.icon}</span>
            </div>
            <div class="collection-info">
                <h3 class="collection-title">${collection.name}</h3>
                <p class="collection-description">${collection.description}</p>
            </div>
            <div class="collection-meta">
                <span class="collection-count">${collection.count}</span>
                <svg viewBox="0 0 24 24" width="20" height="20" class="collection-arrow">
                    <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
            </div>
        </div>
    `).join('');
}

// Render filtered collection items
function renderFilteredCollectionItems(collection, items) {
    if (items.length === 0) {
        collectionContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <h3>No items found</h3>
                <p>Try adjusting your search query</p>
            </div>
        `;
        return;
    }

    collectionContent.innerHTML = items.map(item => {
        switch (collection.id) {
            case 'places':
                return renderPlaceItem(item);
            case 'documents':
                return renderDocumentItem(item);
            case 'photos':
                return renderPhotoItem(item);
            case 'money':
                return renderMoneyItem(item);
            case 'events':
                return renderEventItem(item);
            case 'recommendations':
                return renderRecommendationItem(item);
            case 'learning':
                return renderLearningItem(item);
            case 'links':
                return renderLinkItem(item);
            case 'saved':
                return renderSavedItem(item);
            default:
                return '';
        }
    }).join('');
}

// Generate Assistant Response
function generateAssistantResponse(query) {
    const lowerQuery = query.toLowerCase();

    // Check for specific queries
    if (lowerQuery.includes('italian') || lowerQuery.includes('restaurant') || lowerQuery.includes('brooklyn')) {
        return `
            <strong>Found "Trattoria Bella"</strong><br>
            📍 123 Smith Street, Brooklyn, NY 11201<br>
            From John Smith • March 15, 2024<br><br>
            💬 "Best carbonara I've ever had!"<br><br>
            <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="action-btn primary" style="font-size: 12px;">View in Chat</button>
                <button class="action-btn" style="font-size: 12px;">Get Directions</button>
                <button class="action-btn" style="font-size: 12px;">Save</button>
            </div>
        `;
    }

    if (lowerQuery.includes('ml') || lowerQuery.includes('machine learning') || lowerQuery.includes('notes')) {
        return `
            <strong>Found 23 messages in "ML Study Group"</strong><br><br>
            📄 Lecture slides (12 files)<br>
            🔗 Tutorial links (8 links)<br>
            📝 Discussion summaries<br><br>
            <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="action-btn primary" style="font-size: 12px;">View All</button>
                <button class="action-btn" style="font-size: 12px;">Export Notes</button>
            </div>
        `;
    }

    if (lowerQuery.includes('bill') || lowerQuery.includes('electricity')) {
        return `
            <strong>Found "Electricity Bill"</strong><br>
            ConEd_March_2024.pdf<br>
            Amount: $127.45<br>
            Due: April 5, 2024<br>
            Status: <span style="color: #FF6B6B; font-weight: 600;">UNPAID</span><br><br>
            <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="action-btn primary" style="font-size: 12px;">Open File</button>
                <button class="action-btn" style="font-size: 12px;">Pay Now</button>
            </div>
        `;
    }

    if (lowerQuery.includes('concert') || lowerQuery.includes('ticket')) {
        return `
            <strong>Concert Tickets Payment</strong><br>
            Amount: $180.00<br>
            Paid on: March 19, 2024<br>
            Method: PayPal<br>
            Event: Beyoncé concert - June 20<br><br>
            <div style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="action-btn primary" style="font-size: 12px;">View Receipt</button>
                <button class="action-btn" style="font-size: 12px;">Add to Calendar</button>
            </div>
        `;
    }

    if (lowerQuery.includes('photo') || lowerQuery.includes('picture')) {
        return `
            <strong>Found 2,341 photos & videos</strong><br><br>
            Recent categories:<br>
            🍴 Food (342 items)<br>
            📸 Selfies (189 items)<br>
            🏞️ Nature (156 items)<br>
            🐕 Pets (98 items)<br><br>
            <div style="margin-top: 12px;">
                <button class="action-btn primary" style="font-size: 12px;">Browse Photos</button>
            </div>
        `;
    }

    // Default response
    return `I found several items related to "${query}". Try searching in specific collections like Documents, Photos, or Links for better results!`;
}

// Event Listeners
function setupEventListeners() {
    // Collection card clicks
    collectionsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.collection-card');
        if (card) {
            const collectionId = card.dataset.collectionId;
            openCollection(collectionId);
        }
    });

    // Back button
    document.getElementById('backBtn')?.addEventListener('click', () => {
        collectionDetail.classList.remove('active');
        memoryTab.classList.add('active');
    });

    // Assistant trigger
    document.getElementById('assistantTrigger')?.addEventListener('click', openAssistant);

    // Assistant back button
    document.getElementById('assistantBackBtn')?.addEventListener('click', () => {
        assistantChat.classList.remove('active');
        memoryTab.classList.add('active');
    });

    // Assistant suggestions
    assistantSuggestions.addEventListener('click', (e) => {
        const btn = e.target.closest('.suggestion-btn');
        if (btn) {
            const suggestion = btn.dataset.suggestion;
            assistantInput.value = suggestion;
            sendAssistantMessage(suggestion);
        }
    });

    // Assistant send button
    assistantSend.addEventListener('click', () => {
        sendAssistantMessage(assistantInput.value);
    });

    // Assistant input enter key
    assistantInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendAssistantMessage(assistantInput.value);
        }
    });

    // Filter chips
    filterChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (chip) {
            // Toggle active state
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            // Apply filtering
            const filter = chip.dataset.filter;
            state.activeFilters = filter === 'all' ? [] : [filter];
            performSearch();
        }
    });

    // Search input
    memorySearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        performSearch();
    });

    // Tab navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.dataset.tab;

            // Update active state
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Show appropriate content
            if (tab === 'memory') {
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                memoryTab.classList.add('active');
            } else {
                // Other tabs would go here
                console.log('Switching to tab:', tab);
            }
        });
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
