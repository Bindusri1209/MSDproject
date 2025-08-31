const appAPI = (function(){
  const USERS_KEY = "users";
  const PRODUCTS_KEY = "products";
  const SESSION_KEY = "session";

  function load(key){ return JSON.parse(localStorage.getItem(key) || "[]"); }
  function save(key, data){ localStorage.setItem(key, JSON.stringify(data)); }

  function getCurrentUser(){
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  }
  function setCurrentUser(u){
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    else localStorage.removeItem(SESSION_KEY);
  }

  return {
    login(email, password){
      const users = load(USERS_KEY);
      const u = users.find(x => x.email===email && x.password===password);
      if (!u) return false;
      setCurrentUser(u);
      return true;
    },
    logout(){ setCurrentUser(null); },
    getCurrentUser,

    applySeller({ name, email, password, shop }){
      let users = load(USERS_KEY);
      if (users.find(x => x.email===email)) return false;
      users.push({ name, email, password, shop, role:"seller", isApproved:true }); 
      // ⚠️ set isApproved:false if you want admin approval step
      save(USERS_KEY, users);
      return true;
    },

    addProduct(p){
      let products = load(PRODUCTS_KEY);
      const id = Date.now();
      products.push({ id, stock:10, ...p });
      save(PRODUCTS_KEY, products);
    },
    removeProduct(id){
      let products = load(PRODUCTS_KEY);
      products = products.filter(p => p.id !== id);
      save(PRODUCTS_KEY, products);
    },
    getProductsBySeller(email){
      let products = load(PRODUCTS_KEY);
      return products.filter(p => p.sellerEmail === email);
    }
  };
})();
