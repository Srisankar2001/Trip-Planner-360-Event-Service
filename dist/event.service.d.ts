import { OnModuleInit } from '@nestjs/common';
import { EventDto } from './dto/event.dto';
import { Event } from './entity/event.entity';
import { Repository } from 'typeorm';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class EventService implements OnModuleInit {
    private readonly repo;
    constructor(repo: Repository<Event>);
    onModuleInit(): Promise<void>;
    getAllByCountry(country: string): Promise<ResponseDto<EventDto[] | null>>;
}
