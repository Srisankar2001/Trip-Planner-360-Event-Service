import { Injectable, OnModuleInit } from '@nestjs/common';
import { EventDto } from './dto/event.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from './entity/event.entity';
import { Repository } from 'typeorm';
import { data } from './seed/data';
import { ResponseDto } from './dto/reponseDto.dto';

@Injectable()
export class EventService implements OnModuleInit {
  constructor(
    @InjectRepository(Event)
    private readonly repo: Repository<Event>,
  ) {}

  async onModuleInit() {
    await this.repo.save(data);
  }

  async getAllByCountry(
    country: string,
  ): Promise<ResponseDto<EventDto[] | null>> {
    if (!country) {
      return new ResponseDto(false, 'Missing required query parameters', null);
    }

    if (country.trim() === '') {
      return new ResponseDto(false, 'Query parameters cannot be empty', null);
    }

    country = country.trim().toUpperCase();

    const existCountry = await this.repo.exists({
      where: [{ country: country }],
    });

    if (!existCountry) {
      return new ResponseDto(false, 'Destination Not Found', null);
    }

    const eventList: EventDto[] = [];
    const data = await this.repo.find({ where: { country: country }, take: 3 });
    data.forEach((data) => {
      eventList.push(
        new EventDto(data.id, data.name, data.date, data.category),
      );
    });
    return new ResponseDto(true, 'Events Fetched Successfully', eventList);
  }
}
