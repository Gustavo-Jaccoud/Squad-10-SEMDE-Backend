import { PartialType } from "@nestjs/swagger";
import { CreateActionCompleteDto } from "./create.action.complete";

export class UpdateActionCompleteDto extends PartialType(CreateActionCompleteDto) {}