// 1. قائمة المستخدمين
export const initialUsers = [
  { id: 1, name: 'أيمن السوري', email: 'ayman@example.com', phone: '+963912345678', role: 'admin' },
  { id: 2, name: 'أحمد عبد', email: 'ahmad@example.com', phone: '+963987654321', role: 'customer' },
  { id: 3, name: 'نور الشام', email: 'nour@example.com', phone: '+963955566677', role: 'customer' }
];

// 2. قائمة المنتجات الموحدة (تم دمج جميع المنتجات هنا)
export const INITIAL_PRODUCTS = [
  // منتجاتك المحلية (التي تملك صوراً لها في مجلد public)
  { id: 1, name: "شيبس ليز", price: 5000, category: "شيبس", image: "/images/lays.jpg" },
  { id: 2, name: "بسكويت دايجستف", price: 7000, category: "بسكويت", image: "/images/digestive.jpg" },

  // المنتجات الأخرى (التي تستخدم روابط الصور الخارجية)
  { id: '101', name: 'أرز بسمتي فاخر 1 كغ', category: 'غذائية', price: 25000, image: '' },
  { id: '102', name: 'زيت دوار الشمس 1 لتر', category: 'غذائية', price: 18000, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=300' },
  { id: '201', name: 'بسكويت شوكولاتة دبل', category: 'بسكويت', price: 3500, image: 'https://images.unsplash.com/photo-1558961309-dbdf44783308?auto=format&fit=crop&q=80&w=300' },
  { id: '301', name: 'كولا عبوة عائلية', category: 'مشروبات', price: 8500, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300' },
  { id: '401', name: 'علكة نعناع بارد', category: 'علكة', price: 1500, image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=300' },
  { id: '501', name: 'سائل غسيل الأطباق 1 لتر', category: 'منظفات', price: 11000, image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=300' },
  { id: '602', name: 'شيبس ذرة بنكهة الجبنة', category: 'شيبس', price: 3000, image: 'https://images.unsplash.com/photo-1518047601542-79f18c655718?auto=format&fit=crop&q=80&w=300' }
];

// 3. قائمة التصنيفات
export const categories = ['الكل', 'غذائية', 'بسكويت', 'مشروبات', 'علكة', 'منظفات', 'شيبس'];