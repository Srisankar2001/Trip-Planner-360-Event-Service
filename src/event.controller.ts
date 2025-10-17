import { Controller, Get, Query } from '@nestjs/common';
import { EventDto } from './dto/event.dto';
import { EventService } from './event.service';
import { ResponseDto } from './dto/reponseDto.dto';

@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}
  @Get()
  async getAllByCountry(
    @Query('country') country: string,
  ): Promise<ResponseDto<EventDto[] | null>> {
    return this.eventService.getAllByCountry(country);
  }
}
