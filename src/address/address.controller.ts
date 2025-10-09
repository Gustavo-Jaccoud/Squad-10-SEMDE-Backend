import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AddressService } from './address.service';
import { ApiResponse } from '../common/dtos/response.dto';
import { AddressDto } from './dtos/address.dto';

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
}
