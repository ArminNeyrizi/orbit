import {products} from '@/lib/catalog';
export function GET(){return Response.json({mode:'demo',currency:'IRT',fulfillment:false,products},{headers:{'Cache-Control':'public, max-age=60'}});}