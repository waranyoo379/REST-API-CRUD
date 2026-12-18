export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type MenuItem = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: MenuItem[] = [
  { id: 1, name: 'ข้าวกะเพราหมูกรอบ', shop: 'ครัวแม่โจ้', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำหมูสับ', shop: 'ลุงหนวดก๋วยเตี๋ยว', category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 3, name: 'ชาเย็น', shop: 'ป้าหน่อยเครื่องดื่ม', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'หวานใจขนมไทย', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 5, name: 'ข้าวหมูแดงหมูกรอบ', shop: 'ครัวแม่โจ้', category: 'rice', price: 60, spicyLevel: 1 },
  { id: 6, name: 'บะหมี่เกี๊ยวแห้ง', shop: 'ลุงหนวดก๋วยเตี๋ยว', category: 'noodle', price: 45, spicyLevel: 2 },
  { id: 7, name: 'อเมริกาโน่เย็น', shop: 'ป้าหน่อยเครื่องดื่ม', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'หวานใจขนมไทย', category: 'dessert', price: 65, spicyLevel: 0 },
  { id: 9, name: 'ข้าวผัดต้มยำกุ้ง', shop: 'ครัวแม่โจ้', category: 'rice', price: 70, spicyLevel: 3 },
  { id: 10, name: 'เย็นตาโฟ', shop: 'ลุงหนวดก๋วยเตี๋ยว', category: 'noodle', price: 50, spicyLevel: 2 },
];