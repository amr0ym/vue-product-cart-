const { createApp } = Vue;

createApp({
  data() {
    return {
      products: [
        { id: 1, name: 'Laptop', price: 120, inStock: true, desc: 'High performance laptop', img: 'https://via.placeholder.com/150' },
        { id: 2, name: 'Mouse', price: 30, inStock: true, desc: 'Wireless mouse', img: 'https://via.placeholder.com/150' },
        { id: 3, name: 'Keyboard', price: 45, inStock: false, desc: 'Mechanical keyboard', img: 'https://via.placeholder.com/150' }
      ],
      cartCount: 0,
      showProducts: true,
      discount: 10
    }
  },
  methods: {
    addToCart(product) {
      this.cartCount++;
      alert(product.name + ' added to cart');
    },
    toggleProducts() {
      this.showProducts = !this.showProducts;
    }
  },
  computed: {
    isEmpty() {
      return this.products.length === 0;
    }
  },
  template: `
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Shop</a>
      <div class="d-flex">
        <span class="badge bg-primary">Cart: {{ cartCount }}</span>
      </div>
    </div>
  </nav>
  <div class="container">
    <button class="btn btn-secondary mb-3" @click="toggleProducts">Toggle Products</button>
    <div v-if="discount > 0" class="alert alert-success">Discount: {{ discount }}%</div>
    <div v-show="showProducts">
      <div v-if="isEmpty" class="alert alert-warning">No products available</div>
      <div class="row" v-else>
        <div class="col-md-4 mb-4" v-for="product in products" :key="product.id">
          <div class="card h-100">
            <img :src="product.img" class="card-img-top" alt="Product Image">
            <div class="card-body">
              <h5 class="card-title" :class="{'text-muted': !product.inStock}">{{ product.name }}</h5>
              <p class="card-text">{{ product.desc }}</p>
              <p class="card-text">${{ product.price }}</p>
              <p v-if="product.inStock" class="text-success">In Stock</p>
              <p v-else-if="product.price < 50" class="text-warning">Limited Stock</p>
              <p v-else class="text-danger">Out of Stock</p>
              <button class="btn btn-primary" @click="addToCart(product)" :disabled="!product.inStock">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `
}).mount('#app');
