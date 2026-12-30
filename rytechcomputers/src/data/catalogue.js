import catalogue from './catalogue.json'
import heroLaptopImage from '../images/hero-removebg.png'

const { categories, items } = catalogue

const products = items.map((item) => {
  const specs = item.specs || {}
  const isXps = /xps/i.test(item.name)
  return {
    id: String(item.id),
    sku: item.sku,
    name: item.name,
    slug: item.sku.toLowerCase(),
    category: item.category,
    categoryName: item.category,
    brandName: item.make,
    make: item.make,
    model: item.name,
    productType: item.category.toLowerCase(),
    shortDescription: '',
    description: '',
    condition: 'brand_new',
    conditionGrade: 'A',
    specifications: specs,
    image: isXps ? heroLaptopImage : item.image,
    price: item.price ?? 0,
    currency: item.currency ?? 'KSH',
    availability: item.stock > 0 ? 'in_stock' : 'out_of_stock',
    stockQuantity: item.stock ?? 0,
    conditionLabel: 'Brand New',
    gradeLabel: 'A',
  }
})

const categoriesList = categories

const productsByCategory = (category) =>
  !category ? products : products.filter((p) => p.category === category)

const getCategoryBySlug = (slug) =>
  categoriesList.find((c) => c.toLowerCase().replace(/ /g, '-') === slug)

export {
  products,
  categoriesList as categories,
  productsByCategory,
  getCategoryBySlug,
}
export default { products, categories: categoriesList }
