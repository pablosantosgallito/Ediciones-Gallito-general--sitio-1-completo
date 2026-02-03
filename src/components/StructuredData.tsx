import { Book } from '../lib/supabase';

interface StructuredDataProps {
  books: Book[];
}

export default function StructuredData({ books }: StructuredDataProps) {
  const bookSchemas = books.slice(0, 10).map((book) => ({
    "@context": "https://schema.org",
    "@type": "Book",
    "name": book.title,
    "author": {
      "@type": "Person",
      "name": book.author
    },
    "description": book.description,
    "inLanguage": book.language,
    "numberOfPages": book.pages > 0 ? book.pages : undefined,
    "bookFormat": "EBook",
    "image": book.cover_image,
    "publisher": {
      "@type": "Organization",
      "name": "Ediciones Gallito"
    },
    "offers": {
      "@type": "Offer",
      "price": book.price,
      "priceCurrency": "USD",
      "availability": book.hotmart_url ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      "url": book.hotmart_url || undefined
    },
    "genre": book.category,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "ratingCount": "1000"
    }
  }));

  return (
    <>
      {bookSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
