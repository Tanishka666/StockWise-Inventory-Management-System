
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api/products';

function App() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const [form, setForm] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
        minStock: 5
    });

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Load products from backend
    const loadProducts = async () => {
        try {
            setLoading(true);

            const response = await axios.get(API);
            setProducts(response.data);
        } catch (error) {
            setMessage('Unable to load products. Check backend connection.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or update product
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage('');

            const data = {
                ...form,
                price: Number(form.price),
                quantity: Number(form.quantity),
                minStock: Number(form.minStock)
            };

            if (editId) {
                await axios.put(`${API}/${editId}`, data);
                setMessage('Product updated successfully!');
            } else {
                await axios.post(API, data);
                setMessage('Product added successfully!');
            }

            setForm({
                name: '',
                category: '',
                price: '',
                quantity: '',
                minStock: 5
            });

            setEditId(null);

            await loadProducts();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to save product. Please try again.'
            );
        } finally {
            setSaving(false);
        }
    };

    // Fill form with selected product details
    const handleEdit = (product) => {
        setForm({
            name: product.name,
            category: product.category,
            price: product.price,
            quantity: product.quantity,
            minStock: product.minStock
        });

        setEditId(product._id);
        setMessage('');
    };

    // Cancel editing
    const handleCancel = () => {
        setEditId(null);

        setForm({
            name: '',
            category: '',
            price: '',
            quantity: '',
            minStock: 5
        });

        setMessage('');
    };

    // Delete product
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            setMessage('');

            await axios.delete(`${API}/${id}`);

            setMessage('Product deleted successfully!');
            await loadProducts();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to delete product. Please try again.'
            );
        }
    };

    // Get unique product categories
const categories = [
    'All',
    ...new Set(products.map((product) => product.category))
];

// Search and filter products
const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory;

    return matchesSearch && matchesCategory;
});


     // Low stock count for dashboard
    const lowStock = products.filter(
    (product) =>
        product.quantity > 0 &&
        product.quantity <= product.minStock
).length;

    // Dashboard calculations
    const lowStockProducts = products.filter(
    (product) =>
        product.quantity > 0 &&
        product.quantity <= product.minStock
);

    const outOfStock = products.filter(
        (product) => product.quantity === 0
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + product.quantity,
        0
    );

    const totalInventoryValue = products.reduce(
    (total, product) => total + (product.price * product.quantity),
    0
);

    return (
        <div className="app">

            <header>
                <h1>StockWise</h1>
                <p>Simple Inventory Management</p>
            </header>

            <main>

                {/* Dashboard */}
                <section className="stats">

                    <div className="stat-card">
                        <h3>Total Products</h3>
                        <h2>{products.length}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Total Stock</h3>
                        <h2>{totalStock}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Low Stock</h3>
                        <h2>{lowStock}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Out of Stock</h3>
                        <h2>{outOfStock}</h2>
                    </div>

                    
                    

                </section>

                {/* Add and Edit Product */}
                <section className="panel">

                    <h2>{editId ? 'Edit Product' : 'Add New Product'}</h2>

                    <form onSubmit={handleSubmit} className="product-form">

                        <input
                            name="name"
                            placeholder="Product name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="category"
                            placeholder="Category"
                            value={form.category}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Price"
                            value={form.price}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="quantity"
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="minStock"
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Minimum stock"
                            value={form.minStock}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit" disabled={saving}>
                            {saving
                                ? 'Saving...'
                                : editId
                                    ? 'Update Product'
                                    : 'Add Product'}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                className="cancel"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        )}

                    </form>

                    {message && (
                        <p className="message" role="status">
                            {message}
                        </p>
                    )}

                </section>

{/* Low Stock Alerts */}
<section className="panel">
    <h2>Low Stock Alerts</h2>

    {lowStockProducts.length === 0 ? (
        <p className="empty">
            All products have sufficient stock.
        </p>
    ) : (
        <div className="alert-list">
            {lowStockProducts.map((product) => (
                <div className="alert-item" key={product._id}>
                    <div>
                        <strong>{product.name}</strong>
                        <p>Category: {product.category}</p>
                    </div>

                    <span className="low">
                        Only {product.quantity} left
                    </span>
                </div>
            ))}
        </div>
    )}
</section>
                {/* Product Inventory */}
                <section className="panel">

                    <div className="table-heading">
    <h2>Product Inventory</h2>

    <input
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
    >
        {categories.map((category) => (
            <option key={category} value={category}>
                {category}
            </option>
        ))}
    </select>
</div>

                    <div className="table-wrap">

                        <table>

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="empty">
                                            Loading products...
                                        </td>
                                    </tr>
                                ) : (
                                    filteredProducts.map((product) => (

                                        <tr key={product._id}>

                                            <td>{product.name}</td>
                                            <td>{product.category}</td>
                                            <td>₹{product.price}</td>
                                            <td>{product.quantity}</td>

                                            <td>
                                                <span
                                                    className={
                                                        product.quantity === 0
                                                            ? 'out'
                                                            : product.quantity <= product.minStock
                                                                ? 'low'
                                                                : 'in'
                                                    }
                                                >
                                                    {product.quantity === 0
                                                        ? 'Out of Stock'
                                                        : product.quantity <= product.minStock
                                                            ? 'Low Stock'
                                                            : 'In Stock'}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className="edit"
                                                    onClick={() => handleEdit(product)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete"
                                                    onClick={() => handleDelete(product._id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>

                                    ))
                                )}

                            </tbody>

                        </table>

                        {!loading && filteredProducts.length === 0 && (
                            <p className="empty">
                                No products found.
                            </p>
                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default App;
