import React, { useMemo, useState } from 'react';
import { Clock3, Heart, Search, ShoppingBag, Star, Users } from 'lucide-react';

const recipes = [
  { id: 1, name: 'Margherita', category: 'Classic', time: '25 min', rating: '4.9', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85', description: 'The timeless Italian favorite with sweet tomato, fresh mozzarella and basil.', ingredients: ['Pizza dough', 'San Marzano tomatoes', 'Fresh mozzarella', 'Basil', 'Extra virgin olive oil'] },
  { id: 2, name: 'Pepperoni', category: 'Popular', time: '30 min', rating: '4.8', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85', description: 'Crispy-edged pepperoni, bubbling mozzarella and a rich tomato base.', ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Pepperoni', 'Oregano'] },
  { id: 3, name: 'Garden Veggie', category: 'Vegetarian', time: '28 min', rating: '4.7', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85', description: 'A colorful medley of seasonal vegetables over creamy, herby cheese.', ingredients: ['Pizza dough', 'Tomato sauce', 'Bell peppers', 'Mushrooms', 'Red onion', 'Mozzarella'] },
  { id: 4, name: 'Mushroom Truffle', category: 'Gourmet', time: '35 min', rating: '5.0', image: 'https://images.unsplash.com/photo-1598023696416-0193a0b5c2fa?auto=format&fit=crop&w=900&q=85', description: 'Roasted mushrooms and caramelized onion finished with aromatic truffle oil.', ingredients: ['Thin pizza dough', 'Fontina cheese', 'Mushrooms', 'Caramelized onion', 'Truffle oil', 'Thyme'] },
  { id: 5, name: 'Hawaiian', category: 'Classic', time: '32 min', rating: '4.6', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85', description: 'A sweet-and-savory combination of juicy pineapple, ham and mozzarella.', ingredients: ['Pizza dough', 'Tomato sauce', 'Ham', 'Pineapple', 'Mozzarella'] },
  { id: 6, name: 'Spicy BBQ Chicken', category: 'Popular', time: '40 min', rating: '4.9', image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85', description: 'Smoky chicken, red onion and peppers drizzled with tangy barbecue sauce.', ingredients: ['Pizza dough', 'BBQ sauce', 'Roasted chicken', 'Red onion', 'Mozzarella', 'Fresh cilantro'] }
];

function App() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [selected, setSelected] = useState(null);

  const categories = ['All', ...new Set(recipes.map((recipe) => recipe.category))];
  const filtered = useMemo(() => recipes.filter((recipe) => {
    const matchesCategory = category === 'All' || recipe.category === category;
    const matchesSearch = `${recipe.name} ${recipe.description}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className="min-h-screen bg-[#fffaf2] text-[#332d28]">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-[#352a20]/10 bg-[#fffaf2]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <button onClick={() => { setCategory('All'); setSearch(''); }} className="flex items-center gap-2.5" aria-label="Go to top">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e84a32] text-xl text-white shadow-[0_8px_18px_rgba(232,74,50,.24)]">🍕</span>
            <span className="font-serif text-[24px] font-bold tracking-tight">Forno & Flour</span>
          </button>
          <nav className="hidden items-center gap-8 text-[14px] font-semibold md:flex">
            <a href="#recipes" className="text-[#e84a32]">Recipes</a>
            <a href="#ingredients" className="transition hover:text-[#e84a32]">Ingredients</a>
            <a href="#story" className="transition hover:text-[#e84a32]">Our story</a>
          </nav>
          <button className="relative grid h-11 w-11 place-items-center rounded-full border border-[#332d28]/15 transition hover:border-[#e84a32] hover:text-[#e84a32]" aria-label="Saved recipes">
            <Heart size={19} fill={favorites.length ? '#e84a32' : 'none'} />
            {favorites.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#e84a32] text-[10px] text-white">{favorites.length}</span>}
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden pt-[76px]">
          <div className="mx-auto grid min-h-[520px] max-w-[1180px] items-center gap-8 px-5 py-14 lg:grid-cols-[46%_54%] lg:px-8">
            <div className="relative z-10">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7cbbd] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#b44735]">
                <span class="h-1.5 w-1.5 rounded-full bg-[#e84a32]" /> From our oven
              </p>
              <h1 class="max-w-xl font-serif text-[58px] leading-[0.98] tracking-[-0.04em] md:text-[76px]">Pizza made with <em class="text-[#e84a32]">passion.</em></h1>
              <p className="mt-6 max-w-md text-[17px] leading-7 text-[#72685f]">Discover simple, soulful pizza recipes made for slow weekends, lively tables and one more slice.</p>
              <a href="#recipes" className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-[#332d28] px-7 text-sm font-bold text-white shadow-[0_14px_30px_rgba(51,45,40,.18)] transition hover:-translate-y-0.5 hover:bg-[#e84a32]">
                Explore recipes <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="relative h-[390px] lg:h-[520px]">
              <div className="absolute right-[-80px] top-[-20px] h-[460px] w-[460px] rounded-full border-[70px] border-[#f1dec2] lg:right-[-10px] lg:h-[520px] lg:w-[520px]" />
              <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1100&q=90" alt="Freshly baked pizza" className="absolute bottom-[-35px] right-[-18px] h-[390px] w-[390px] rounded-full object-cover shadow-[0_28px_60px_rgba(98,58,35,.22)] md:h-[440px] md:w-[440px] lg:right-[-28px] lg:h-[490px] lg:w-[490px]" />
              <div className="absolute bottom-8 left-2 rounded-2xl border border-white/70 bg-white/90 px-5 py-4 shadow-xl backdrop-blur md:left-0">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a09a91]">This week</p>
                <p className="mt-1 font-serif text-xl font-bold">Mushroom Truffle</p>
              </div>
            </div>
          </div>
        </section>

        <section id="recipes" className="border-t border-[#332d28]/10 bg-white/55 py-16 lg:py-20">
          <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e84a32]">The recipe collection</p>
                <h2 className="mt-3 font-serif text-[42px] leading-tight md:text-[52px]">Find your perfect slice</h2>
              </div>
              <label className="flex h-12 w-full items-center gap-3 rounded-full border border-[#332d28]/15 bg-white px-5 md:w-[280px]">
                <Search size={17} className="text-[#9b9288]" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search recipes" className="w-full bg-transparent text-sm outline-none placeholder:text-[#aaa298]" />
              </label>
            </div>

            <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
              {categories.map((item) => (
                <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${category === item ? 'bg-[#e84a32] text-white shadow-[0_8px_18px_rgba(232,74,50,.18)]' : 'border border-[#332d28]/10 bg-white hover:border-[#e84a32]/40'}`}>{item}</button>
              ))}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((recipe) => (
                <article key={recipe.id} className="recipe-card group overflow-hidden rounded-[24px] border border-[#332d28]/10 bg-white">
                  <button onClick={() => setSelected(recipe)} className="relative block h-[250px] w-full overflow-hidden" aria-label={`View ${recipe.name} recipe`}>
                    <img src={recipe.image} alt={recipe.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#b44735] backdrop-blur">{recipe.category}</span>
                  </button>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <button onClick={() => setSelected(recipe)} className="text-left">
                        <h3 className="font-serif text-[27px] font-bold leading-tight">{recipe.name}</h3>
                      </button>
                      <button onClick={() => toggleFavorite(recipe.id)} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${favorites.includes(recipe.id) ? 'border-[#e84a32] bg-[#fff0ec] text-[#e84a32]' : 'border-[#332d28]/10 text-[#81796f] hover:border-[#e84a32] hover:text-[#e84a32]'}`} aria-label={`Save ${recipe.name}`}>
                        <Heart size={16} fill={favorites.includes(recipe.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <p className="mt-3 min-h-[44px] text-[14px] leading-[22px] text-[#81796f]">{recipe.description}</p>
                    <div class="mt-5 flex items-center justify-between border-t border-[#332d28]/8 pt-4 text-[13px] text-[#81796f]">
                      <span className="flex items-center gap-1.5"><Clock3 size={15} /> {recipe.time}</span>
                      <span className="flex items-center gap-1.5"><Star size={15} fill="#e7a33e" className="text-[#e7a33e]" /> {recipe.rating}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && <div className="mt-10 rounded-[24px] border border-dashed border-[#332d28]/20 py-16 text-center text-[#81796f]">No pizzas found. Try another search or category.</div>
          </div>
        </section>

        <section id="story" className="bg-[#332d28] py-16 text-white">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f59b70]">Our kitchen note</p>
              <h2 className="mt-4 max-w-lg font-serif text-[44px] leading-tight">Good pizza begins with simple things.</h2>
            </div>
            <div className="grid grid-cols-3 gap-4 self-end">
              {[['48h', 'Slow-fermented dough'], ['100%', 'Fresh ingredients'], ['6', 'Tasty signatures']].map(([value, label]) => (
                <div key={label} className="border-l border-white/15 pl-4">
                  <p className="font-serif text-[32px] font-bold text-[#f59b70]">{value}</p>
                  <p className="mt-1 text-xs leading-5 text-white/65">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#201a16]/70 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-[28px] bg-[#fffaf2] shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative h-[280px]">
              <img src={selected.image} alt={selected.name} className="h-full w-full object-cover" />
              <button onClick={() => setSelected(null)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-xl shadow-lg" aria-label="Close">×</button>
            </div>
            <div className="p-6 md:p-8">
              <p class="text-xs font-bold uppercase tracking-[.18em] text-[#e84a32]">{selected.category}</p>
              <h2 className="mt-2 font-serif text-[38px] font-bold">{selected.name}</h2>
              <p className="mt-3 text-[#81796f]">{selected.description}</p>
              <div id="ingredients" className="mt-6 rounded-2xl border border-[#332d28]/10 bg-white p-5">
                <h3 className="font-serif text-xl font-bold">Ingredients</h3>
                <ul className="mt-3 grid gap-2 text-sm text-[#81796f] sm:grid-cols-2">
                  {selected.ingredients.map((ingredient) => <li key={ingredient} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#e84a32]" />{ingredient}</li>)}
                </ul>
              </div>
              <button className="mt-6 flex h-12 items-center gap-2 rounded-full bg-[#332d28] px-6 text-sm font-bold text-white"><ShoppingBag size={17} /> Add ingredients</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
