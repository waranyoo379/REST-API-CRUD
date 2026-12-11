export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าแดง', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ไก่ต้มเจ๊อ้วน', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือหมู', shop: 'ก๋วยเตี๋ยวลุงหนวด', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 4, name: 'ผัดไทกุ้งสด', shop: 'ครัวป้าแดง', category: 'noodle', price: 70, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น', shop: 'เครื่องดื่มน้องฟ้า', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 6, name: 'กาแฟโบราณ', shop: 'เครื่องดื่มน้องฟ้า', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 7, name: 'ข้าวเหนียวมะม่วง', shop: 'ของหวานแม่นิด', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 8, name: 'บัวลอยไข่หวาน', shop: 'ของหวานแม่นิด', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 9, name: 'ข้าวผัดพริกแกงหมู', shop: 'ครัวป้าแดง', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 10, name: 'บะหมี่ต้มยำหมูสับ', shop: 'ก๋วยเตี๋ยวลุงหนวด', category: 'noodle', price: 45, spicyLevel: 5 },
];
