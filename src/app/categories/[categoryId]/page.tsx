import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import Image from "next/image";

type SubCategory = {
  _id: string;
  name: string;
  category: string;
};

type Category = {
  _id: string;
  name: string;
  image: string;
};

export default async function CategoryDetails({
  params,
}: {
  params: { categoryId: string };
}) {
  const { categoryId } = params;

  const categoryRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${categoryId}`,
    { cache: "no-store" }
  );


  const categoryData = await categoryRes.json();
  const category: Category = categoryData?.data;

  const subRes = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${categoryId}/subcategories`,
    { cache: "no-store" }
  );


const subData = await subRes.json();
const subcategories: SubCategory[] = subData.data || [];
console.log(categoryId)

  return (
    <main>
      <div className="bg-gradient-to-r from-green-500 to-green-400 py-10 text-white">
        <div className="container mx-auto max-w-5xl">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink >
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Link href="/categories">Categories</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              <BreadcrumbItem>
                <BreadcrumbPage>{category?.name || "Category"}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex items-center gap-4">
            {category?.image && (
              <Image
                src={category.image}
                width={60}
                height={60}
                alt={category.name || "Category"}
                className="rounded-lg bg-white p-1"
              />
            )}

            <div>
              <h1 className="text-3xl font-bold">
                {category?.name || "Category"}
              </h1>
              <p className="text-sm opacity-80">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl py-8">
        <h2 className="mb-4 text-xl font-semibold">Subcategories</h2>

        {subcategories.length === 0 ? (
          <p className="text-gray-500">No subcategories found.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {subcategories.map((sub) => (
              <div
                key={sub._id}
                className="rounded-lg border p-4 text-center shadow"
              >
                {sub.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}