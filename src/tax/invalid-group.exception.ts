import { BadRequestException } from "@nestjs/common";

export class InvalidGroupException extends BadRequestException {
  constructor(group: unknown) {
    super(`Невідома група: ${String(group)}. Допустимі групи: 1, 2, 3, 4`);
  }
}
