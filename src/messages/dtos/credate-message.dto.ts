import { IsString } from 'class-validator';

/** Matches class-validator’s message callback shape without relying on resolved package types in decorators. */
type StringValidationMessageArgs = {
  property: string;
  value: unknown;
};

export class CreateMessageDto {
  @IsString({
    message: (args: StringValidationMessageArgs) =>
      `${args.property} must be a string, got ${typeof args.value}.`,
  })
  content: string;
}
