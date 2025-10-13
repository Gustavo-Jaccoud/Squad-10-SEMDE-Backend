import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Req, Put } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ApiResponse } from 'src/common/dtos/response.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { ContactDto } from './dtos/contact.dto';
import { ContactUpdateDto } from './dtos/contact.update.dto';

@Controller('contact')
export class ContactController {
    constructor(private readonly contactService: ContactService) { }

    @Roles('ADVISOR')
    @Post()
    async create(@Body() body: ContactDto, @Req() req) {

        console.log(req);
        const userId = req.user.id;
        return new ApiResponse(
            'Contact created successfully',
            await this.contactService.create(body, userId),
            201);
    }

    @Get()
    async getAll() {
        return new ApiResponse(
            "Contacts retrieved",
            await this.contactService.getAll()
        );
    }

    @Get(":id")
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            "Contact retrieved by ID",
            await this.contactService.getById(id)
        );
    }

    @Put(":id")
    async update(@Param('id') id: string, @Body() body: ContactUpdateDto) {

        if (body.name === undefined && body.email === undefined && body.phone === undefined 
            && body.addressId === undefined && body.dateOfBirth === undefined && body.education === undefined) {
            throw new BadRequestException("No data provided for update");
        }
        return new ApiResponse(
            "Contact updated",
            await this.contactService.update(id, body)
        );
    }

    @Delete(":id")
    async delete(@Param('id') id: string) {
        await this.contactService.delete(id);
        return new ApiResponse(
            "Contact deleted",
            [],
            204
        );
    }
}
