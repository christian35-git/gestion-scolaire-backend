export class Student {
  constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly email: string,
    public readonly createdAt: Date,
    public readonly classId: string | null = null,
  ) {}
}