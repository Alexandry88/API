import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { ProductSituation } from "./ProductSituation"
import { ProductCategory } from "./ProductCategory"

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column()
  productSituationId!: number;

  @Column()
  productCategoryId!: number;

  @CreateDateColumn({ name: "createdAt" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updatedAt" })
  updatedAt!: Date;

  // Relações
  @ManyToOne(() => ProductSituation, (situation) => situation.products)
  @JoinColumn({ name: "productSituationId" })
  situation!: ProductSituation;

  @ManyToOne(() => ProductCategory, (category) => category.products)
  @JoinColumn({ name: "productCategoryId" })
  category!: ProductCategory;
}
