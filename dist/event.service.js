"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const common_1 = require("@nestjs/common");
const event_dto_1 = require("./dto/event.dto");
const typeorm_1 = require("@nestjs/typeorm");
const event_entity_1 = require("./entity/event.entity");
const typeorm_2 = require("typeorm");
const data_1 = require("./seed/data");
const reponseDto_dto_1 = require("./dto/reponseDto.dto");
let EventService = class EventService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async onModuleInit() {
        await this.repo.save(data_1.data);
    }
    async getAllByCountry(country) {
        if (!country) {
            return new reponseDto_dto_1.ResponseDto(false, 'Missing required query parameters', null);
        }
        if (country.trim() === '') {
            return new reponseDto_dto_1.ResponseDto(false, 'Query parameters cannot be empty', null);
        }
        country = country.trim().toUpperCase();
        const existCountry = await this.repo.exists({
            where: [{ country: country }],
        });
        if (!existCountry) {
            return new reponseDto_dto_1.ResponseDto(false, 'Destination Not Found', null);
        }
        const eventList = [];
        const data = await this.repo.find({ where: { country: country }, take: 3 });
        data.forEach((data) => {
            eventList.push(new event_dto_1.EventDto(data.id, data.name, data.date, data.category));
        });
        return new reponseDto_dto_1.ResponseDto(true, 'Events Fetched Successfully', eventList);
    }
};
exports.EventService = EventService;
exports.EventService = EventService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EventService);
//# sourceMappingURL=event.service.js.map