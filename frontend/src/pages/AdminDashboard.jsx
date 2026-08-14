import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('غذائية');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  const token = localStorage.getItem('token');

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('خطأ في جلب المنتجات:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setName('');
    setPrice('');
    setCategory('غذائية');
    setDescription('');
    setImageFile(null);
    setImageUrl('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', Number(price));
    formData.append('category', category);
    formData.append('description', description);

    if (imageFile) {
      formData.append('image', imageFile);
    } else if (imageUrl) {
      formData.append('imageUrl', imageUrl);
    }

    const url = editingId
      ? `http://localhost:5000/api/products/${editingId}`
      : 'http://localhost:5000/api/products';

    const method = editingId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        alert(editingId ? 'تم تعديل المنتج بنجاح!' : 'تم إضافة المنتج بنجاح!');
        resetForm();
        fetchProducts();
      } else {
        alert('حدث خطأ، تأكد من تسجيل الدخول بصلاحية مسؤول.');
      }
    } catch (err) {
      console.error('خطأ في الاتصال بالسيرفر:', err);
    }
  };

  const handleEditClick = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category || 'غذائية');
    setDescription(product.description || '');
    setImageUrl(product.imageUrl || '');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت تأكد من رغبتك في حذف هذا المنتج؟')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        alert('تم حذف المنتج بنجاح.');
        fetchProducts();
      } else {
        alert('فشل عملية الحذف.');
      }
    } catch (err) {
      console.error('خطأ أثناء الحذف:', err);
    }
  };

  // الأنماط الثابتة المضمنة
  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #E5E7EB',
    backgroundColor: '#F9FAFB',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    marginTop: '6px',
  };

  const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    display: 'block',
  };

  return (
    <div style={{ backgroundColor: '#F3F4F6', minHeight: '100vh', padding: '30px 20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', direction: 'rtl' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* الهيدر */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px 30px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', color: '#111827', fontWeight: 'bold' }}>لوحة تحكم الإدارة</h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#6B7280' }}>إدارة المنتجات والأقسام لـ مركز أيمن</p>
          </div>
          <span style={{ backgroundColor: '#FEE2E2', color: '#DC2626', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
            مركز أيمن
          </span>
        </div>

        {/* حاوي التقسيم الرئيسي */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
          
          {/* قسم النموذج */}
          <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '16px', color: '#111827', borderBottom: '1px solid #F3F4F6', paddingBottom: '12px' }}>
              {editingId ? '🔄 تعديل البيانات' : '➕ إضافة منتج جديد'}
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={labelStyle}>اسم المنتج</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="مثال: رز مصري" style={inputStyle} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>السعر (ل.س)</label>
                  <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="0" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>القسم</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="غذائية">غذائية</option>
                    <option value="بسكويت">بسكويت</option>
                    <option value="مشروبات">مشروبات</option>
                    <option value="علكة">علكة</option>
                    <option value="منظفات">منظفات</option>
                    <option value="شيبس">شيبس</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>صورة من الجهاز</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} style={{ ...inputStyle, padding: '8px' }} />
              </div>

              <div>
                <label style={labelStyle}>أو رابط صورة خارجي</label>
                <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." style={inputStyle} />
              </div>

              <div>
                <label style={labelStyle}>الوصف</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" placeholder="تفاصيل المنتج..." style={{ ...inputStyle, resize: 'vertical' }}></textarea>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" style={{ flex: 1, backgroundColor: '#DC2626', color: '#FFFFFF', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
                  {editingId ? 'حفظ التعديلات' : 'إضافة للمتجر'}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} style={{ backgroundColor: '#E5E7EB', color: '#374151', border: 'none', padding: '12px 16px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
                    إلغاء
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* قسم الجدول */}
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6' }}>
              <h2 style={{ margin: 0, fontSize: '16px', color: '#111827', fontWeight: 'bold' }}>
                المنتجات الحالية ({products.length})
              </h2>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textWidth: 'right', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F9FAFB', color: '#6B7280', borderBottom: '1px solid #E5E7EB' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>الصورة</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>الاسم</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>السعر</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>القسم</th>
                    <th style={{ padding: '12px 16px', textAlign: 'center' }}>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => (
                    <tr key={prod._id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <img
                          src={prod.imageUrl || `http://localhost:5000${prod.image}`}
                          alt={prod.name}
                          style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #E5E7EB' }}
                        />
                      </td>
                      <td style={{ padding: '12px 16px', fontWeight: '600', color: '#111827' }}>{prod.name}</td>
                      <td style={{ padding: '12px 16px', color: '#DC2626', fontWeight: 'bold' }}>{prod.price} ل.س</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ backgroundColor: '#F3F4F6', color: '#4B5563', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>
                          {prod.category}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                          <button
                            onClick={() => handleEditClick(prod)}
                            style={{ backgroundColor: '#EFF6FF', color: '#2563EB', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => handleDelete(prod._id)}
                            style={{ backgroundColor: '#FEF2F2', color: '#DC2626', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: '#9CA3AF' }}>
                        لا توجد منتجات مضافة بعد.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;