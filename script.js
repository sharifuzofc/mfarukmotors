// Sample Scooter Data
const scooters = [
    { id: 1, brand: "Honda", model: "Dio", price: 185000, engine: "110cc", mileage: "45kmpl", img: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&w=800&q=60", location: "Dhaka" },
    { id: 2, brand: "Yamaha", model: "RayZR 125", price: 235000, engine: "125cc", mileage: "50kmpl", img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=60", location: "Chattogram" },
    { id: 3, brand: "Suzuki", model: "Access 125", price: 210000, engine: "125cc", mileage: "48kmpl", img: "https://images.unsplash.com/photo-1525160354320-d8e92641c563?auto=format&fit=crop&w=800&q=60", location: "Sylhet" },
    { id: 4, brand: "TVS", model: "Ntorq 125", price: 195000, engine: "125cc", mileage: "42kmpl", img: "https://images.unsplash.com/photo-1517646272502-78c392b448ad?auto=format&fit=crop&w=800&q=60", location: "Rajshahi" },
    { id: 5, brand: "Honda", model: "Grazia", price: 220000, engine: "125cc", mileage: "45kmpl", img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=60", location: "Khulna" },
    { id: 6, brand: "Yamaha", model: "Fascino", price: 175000, engine: "125cc", mileage: "52kmpl", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60", location: "Dhaka" },
    { id: 7, brand: "Suzuki", model: "Burgman Street", price: 255000, engine: "125cc", mileage: "46kmpl", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60", location: "Barishal" },
    { id: 8, brand: "Bajaj", model: "Pulsar NS160", price: 260000, engine: "160cc", mileage: "40kmpl", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60", location: "Dhaka" },
    { id: 9, brand: "Hero", model: "Splendor Plus", price: 135000, engine: "100cc", mileage: "65kmpl", img: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=60", location: "Comilla" },
    { id: 10, brand: "Honda", model: "CB Shine", price: 195000, engine: "125cc", mileage: "55kmpl", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60", location: "Tangail" },
    { id: 11, brand: "Royal Enfield", model: "Classic 350", price: 650000, engine: "350cc", mileage: "35kmpl", img: "https://images.unsplash.com/photo-1542042163497-7b9a4f1f9f78?auto=format&fit=crop&w=800&q=60", location: "Dhaka" },
    { id: 12, brand: "Kawasaki", model: "Ninja 250", price: 1200000, engine: "250cc", mileage: "28kmpl", img: "https://images.unsplash.com/photo-1519052532-6f45f8e6f3a8?auto=format&fit=crop&w=800&q=60", location: "Chattogram" },
    { id: 13, brand: "Suzuki", model: "Gixxer SF", price: 285000, engine: "155cc", mileage: "45kmpl", img: "https://images.unsplash.com/photo-1512070809276-c3f5b1b7d1f7?auto=format&fit=crop&w=800&q=60", location: "Khulna" },
    { id: 14, brand: "TVS", model: "Apache RTR 160", price: 230000, engine: "160cc", mileage: "42kmpl", img: "https://images.unsplash.com/photo-1520975912848-8d7f3c3a8a12?auto=format&fit=crop&w=800&q=60", location: "Mymensingh" },
    { id: 15, brand: "Yamaha", model: "FZ-S V3", price: 290000, engine: "150cc", mileage: "44kmpl", img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=60", location: "Sylhet" },
    { id: 16, brand: "Bajaj", model: "Discover 125", price: 150000, engine: "125cc", mileage: "60kmpl", img: "https://images.unsplash.com/photo-1592503253270-8f0a7a5b9b8b?auto=format&fit=crop&w=800&q=60", location: "Rangpur" },
    { id: 17, brand: "Honda", model: "CB Hornet 2.0", price: 320000, engine: "162cc", mileage: "41kmpl", img: "https://images.unsplash.com/photo-1542042163497-7b9a4f1f9f78?auto=format&fit=crop&w=800&q=60", location: "Barishal" },
    { id: 18, brand: "Hero", model: "HF Deluxe", price: 125000, engine: "97cc", mileage: "70kmpl", img: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=800&q=60", location: "Bogra" },
    { id: 19, brand: "KTM", model: "Duke 200", price: 780000, engine: "199cc", mileage: "30kmpl", img: "https://images.unsplash.com/photo-1512446813577-3d98c0d9b1b0?auto=format&fit=crop&w=800&q=60", location: "Dhaka" },
    { id: 20, brand: "Royal Enfield", model: "Himalayan", price: 720000, engine: "411cc", mileage: "30kmpl", img: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=800&q=60", location: "Sylhet" }
];

// DOM Elements
const scooterGrid = document.getElementById('scooterGrid');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const brandFilter = document.getElementById('brandFilter');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const resetFilters = document.getElementById('resetFilters');
const countEl = document.getElementById('count');

const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

// Utility: format currency
function formatBDT(n){ return '৳ ' + n.toLocaleString(); }

// Render cards
function displayScooters(data){
    scooterGrid.innerHTML='';
    if(!data || data.length===0){
        scooterGrid.innerHTML='<p style="padding:20px;color:var(--muted)">No scooters found.</p>';
        countEl.innerText = 0;
        return;
    }
    countEl.innerText = data.length;
    data.forEach(s => {
        const card = document.createElement('div');
        card.className='card';
        card.innerHTML = `
            <img src="${s.img}" alt="${s.model}">
            <div class="card-info">
                <h3>${s.brand} ${s.model}</h3>
                <p class="price">${formatBDT(s.price)}</p>
                <p class="specs">${s.engine} | ${s.mileage} • ${s.location}</p>
                <div class="actions">
                    <button class="btn-view" data-id="${s.id}">View Details</button>
                    <button class="btn-contact">Contact Seller</button>
                </div>
            </div>
        `;
        scooterGrid.appendChild(card);
    });
}

// Render a grid into a specific container (used for medium/high sections)
function renderGrid(gridId, data){
    const container = document.getElementById(gridId);
    if(!container) return;
    container.innerHTML = '';
    if(!data || data.length === 0){
        container.innerHTML = '<p style="padding:12px;color:var(--muted)">No items found.</p>';
        return;
    }
    data.forEach(s => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${s.img}" alt="${s.model}">
            <div class="card-info">
                <h3>${s.brand} ${s.model}</h3>
                <p class="price">${formatBDT(s.price)}</p>
                <p class="specs">${s.engine} | ${s.mileage} • ${s.location}</p>
                <div class="actions">
                    <button class="btn-view" data-id="${s.id}">View Details</button>
                    <button class="btn-contact">Contact Seller</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Filtering + sorting
function filterData(){
    const brand = brandFilter.value;
    const maxPrice = parseInt(priceRange.value,10);
    const q = searchInput.value.trim().toLowerCase();
    let filtered = scooters.filter(s => {
        const matchesBrand = brand === 'all' || s.brand === brand;
        const matchesPrice = s.price <= maxPrice;
        const matchesQuery = q === '' || (s.model + ' ' + s.brand + ' ' + s.location).toLowerCase().includes(q);
        return matchesBrand && matchesPrice && matchesQuery;
    });

    const sortBy = sortSelect ? sortSelect.value : 'featured';
    if(sortBy === 'priceAsc') filtered.sort((a,b)=>a.price-b.price);
    if(sortBy === 'priceDesc') filtered.sort((a,b)=>b.price-a.price);

    displayScooters(filtered);
}

// Modal
function openModal(id){
    const s = scooters.find(x=>x.id===parseInt(id,10));
    if(!s) return;
    modalBody.innerHTML = `
        <img src="${s.img}" alt="${s.model}">
        <div class="meta">
            <h3>${s.brand} ${s.model}</h3>
            <p class="price">${formatBDT(s.price)}</p>
            <p>${s.engine} • ${s.mileage}</p>
            <p style="color:var(--muted)">Location: ${s.location}</p>
            <p style="margin-top:10px;color:var(--muted)">Seller: John Doe • Posted: 3 days ago</p>
            <div class="cta">
                <button class="btn-view">Call Seller</button>
                <button class="btn-contact">Message</button>
            </div>
            <p style="margin-top:12px;color:var(--muted);font-size:13px">Description: Well-maintained scooter, single owner, service history available.</p>
        </div>
    `;
    modal.setAttribute('aria-hidden','false');
}

function closeModal(){ modal.setAttribute('aria-hidden','true'); }

// Events
priceRange.addEventListener('input', e=>{ priceValue.innerText = formatBDT(parseInt(e.target.value,10)); filterData(); });
brandFilter.addEventListener('change', filterData);
if(sortSelect) sortSelect.addEventListener('change', filterData);
resetFilters && resetFilters.addEventListener('click', ()=>{
    brandFilter.value='all';
    priceRange.value = priceRange.max;
    priceValue.innerText = formatBDT(parseInt(priceRange.value,10));
    sortSelect && (sortSelect.value='featured');
    searchInput.value='';
    filterData();
});

searchBtn && searchBtn.addEventListener('click', filterData);
searchInput && searchInput.addEventListener('keyup', (e)=>{ if(e.key==='Enter') filterData(); });

// Delegate clicks for view details
scooterGrid.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-id]');
    if(btn){ openModal(btn.getAttribute('data-id')); }
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

// Initial setup
priceValue.innerText = formatBDT(parseInt(priceRange.value,10));
displayScooters(scooters);

// Populate medium and high price sections
const mediumItems = scooters.filter(s => s.price >= 150000 && s.price <= 300000);
const highItems = scooters.filter(s => s.price > 300000);
renderGrid('mediumGrid', mediumItems);
renderGrid('highGrid', highItems);

// Footer: fill current year
const yearEl = document.getElementById('currentYear');
if(yearEl) yearEl.innerText = new Date().getFullYear();

// Newsletter handler (simple UX-only subscription)
const newsletterForm = document.getElementById('newsletterForm');
if(newsletterForm){
    newsletterForm.addEventListener('submit', e=>{
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        if(!email) return;
        alert('Thanks! ' + email + ' has been added to our newsletter.');
        newsletterForm.reset();
    });
}

// Top announcement ticker
const offers = [
    'স্পেশাল লঞ্চ অফার: সার্ভিস প্যাকেজে ১০% ছাড় — সীমিত সময়!',
    'গ্রীষ্মকালীন সেল: নির্বাচিত স্কুটারে পর্যন্ত ৳২০,০০০ ছাড়!',
    'এই সপ্তাহান্তে ঢাকা শোরুমে ফ্রি টেস্ট রাইড।',
    'ট্রেড-ইন বোনাস: পুরনো স্কুটারের বিনিময়ে অতিরিক্ত ছাড়।'
];
const topBar = document.getElementById('topBar');
const ticker = document.getElementById('ticker');
const topBarClose = document.getElementById('topBarClose');

function renderTicker(idx=0){
    if(!ticker) return;
    ticker.innerHTML = '<span>' + offers[idx] + ' &nbsp; • &nbsp; ' + offers[(idx+1)%offers.length] + '</span>';
    // also update hero offer text if present
    const heroOfferTextEl = document.getElementById('heroOfferText');
    const heroLocationEl = document.getElementById('heroLocation');
    if(heroOfferTextEl){
        const loc = heroLocationEl ? heroLocationEl.value : '';
        heroOfferTextEl.textContent = (loc ? loc + ' — ' : '') + offers[idx];
    }
}

// Disable offers (user requested to turn offers off)
localStorage.setItem('mfm_offers_dismissed','1');
let offerIndex = 0;
if(!localStorage.getItem('mfm_offers_dismissed')){
    renderTicker(offerIndex);
    var offerInterval = setInterval(()=>{
        offerIndex = (offerIndex+1) % offers.length;
        renderTicker(offerIndex);
    }, 6000);
} else {
    topBar && topBar.classList.add('hidden');
}

topBarClose && topBarClose.addEventListener('click', ()=>{
    topBar && topBar.classList.add('hidden');
    localStorage.setItem('mfm_offers_dismissed', '1');
    clearInterval(offerInterval);
});

// Hero location change updates hero offer immediately
const heroLocation = document.getElementById('heroLocation');
if(heroLocation){
    heroLocation.addEventListener('change', ()=>{
        const idx = offerIndex || 0;
        const heroOfferTextEl = document.getElementById('heroOfferText');
        if(heroOfferTextEl) heroOfferTextEl.textContent = heroLocation.value + ' — ' + offers[idx];
    });
}
