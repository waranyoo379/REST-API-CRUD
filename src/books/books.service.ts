import { Injectable } from '@nestjs/common';
import { InMemoryService } from '../common/in-memory.service';
import { Paginated, paginate } from '../common/pagination';
import { Book, books } from './books.data';

@Injectable()
export class BooksService extends InMemoryService<Book> {
  constructor() {
    super(books, 'หนังสือ');
  }

  findAll(category: string | undefined, page: number, limit: number): Paginated<Book> {
    const filtered = category
      ? this.items.filter((b) => b.category === category)
      : this.items;
    return paginate(filtered, page, limit);
  }

  search(keyword: string): Book[] {
    return this.items.filter((b) =>
      `${b.title} ${b.author}`.toLowerCase().includes(keyword),
    );
  }
}
