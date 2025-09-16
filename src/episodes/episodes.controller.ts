import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
  @Get()
  findAll(@Query('sort') sort: 'asc' | 'desc' = 'desc') {
    console.log(sort);
    return 'all eps';
  }

  @Get('featured')
  findFeatured() {
    return 'featured eps';
  }

  @Get(':id')
  findOne(@Param() id: string) {
    console.log(id);
    return ' one ep';
  }

  @Post()
  create(@Body() input: any) {
    console.log(input);
    return 'new ep';
  }
}
