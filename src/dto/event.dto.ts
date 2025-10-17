export class EventDto {
  id: number;
  name: string;
  date: string;
  category: string;
  constructor(id: number, name: string, date: string, category: string) {
    this.id = id;
    this.name = name;
    this.date = date;
    this.category = category;
  }
}
