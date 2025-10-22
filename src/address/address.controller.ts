import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AddressService } from './address.service';
import { ApiResponse } from '../common/dtos/response.dto';
import { AddressDto } from './dtos/address.dto';
import { AddressUpdateDto } from './dtos/address.update.dto';

@Controller('address')
export class AddressController {
    constructor(private readonly addressService: AddressService) {}

    @Post()
    async createAddress(@Body() body: AddressDto) {
        return new ApiResponse(
            "Address created successfully",
            await this.addressService.create(body),
            201
        );
    }

    @Get()
    async getAllAddress() {
        return new ApiResponse(
            "Addresses retrieved",
            await this.addressService.getAll()
        );
    }
    @Get(':id')
    async getByIdAddress(@Param('id') id: string) {
        return new ApiResponse(
            "Address retrieved by id",
            await this.addressService.getById(id)
        );
    }

    @Delete(':id')
    async deleteAddress(@Param('id') id: string) {
        await this.addressService.delete(id);
        return new ApiResponse(
            "Address deleted successfully",
            []
        );
    }

    @Put(':id')
    async updateAddress(@Param('id') id: string, @Body() body: AddressUpdateDto) {
        const updated = await this.addressService.update(id, body);
        return new ApiResponse(
            "Address updated successfully",
            updated
        );
    }
}
