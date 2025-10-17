import { EventDto } from './dto/event.dto';
import { EventService } from './event.service';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class EventController {
    private readonly eventService;
    constructor(eventService: EventService);
    getAllByCountry(country: string): Promise<ResponseDto<EventDto[] | null>>;
}
