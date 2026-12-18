import { NextResponse } from 'next/server';
import OpenAI, { toFile } from 'openai';

const PROMPTS: Record<string, string> = {
  'paint-correction':
    'Edit this car exterior photo to show realistic results after professional paint correction. Keep the exact same car, angle, background, lighting, and body shape. Remove swirl marks, water spots, and light scratches from the paint surface. Enhance gloss and reflections so the paint looks deeper and cleaner. Do not change the car model, color, or background. Keep the result photorealistic. IMPORTANT: In the final image, completely blur out any and all license plates (front and rear) so that none of the numbers, letters, or characters are legible - apply a strong gaussian blur to the license plate region only, leaving the rest of the car sharp and detailed.',
  'ceramic-coating':
    'Edit this car exterior photo to show the result after professional ceramic coating application. Keep the exact same car, angle, background, body shape, and environment. Add a deep, high-gloss hydrophobic shine to the paint. Significantly enhance reflections and paint depth. Paint should look perfectly smooth, mirror-like, and pristine. Do not change the car model or background. Keep it photorealistic. IMPORTANT: In the final image, completely blur out any and all license plates (front and rear) so that none of the numbers, letters, or characters are legible - apply a strong gaussian blur to the license plate region only, leaving the rest of the car sharp and detailed.',
  'interior-detail':
    'Edit this car interior photo to show the result after a professional interior detail service. Remove all visible dirt, dust, stains, crumbs, and grime from seats, floor mats, dashboard, and door panels. Restore leather and plastic surfaces to look clean, conditioned, and refreshed. Keep the exact same car interior layout, color scheme, materials, and lighting. Do not change the car model or interior design. Keep it photorealistic. IMPORTANT: If any license plates are visible through windows or reflections in the final image, completely blur them out so no numbers, letters, or characters are legible - apply a strong gaussian blur to those areas only.',
};

const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_SIZE_BYTES = 25 * 1024 * 1024; // 25MB (OpenAI limit)

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;
    const service = formData.get('service') as string | null;

    if (!imageFile || !service) {
      return NextResponse.json({ error: 'Missing image or service' }, { status: 400 });
    }
    if (!PROMPTS[service]) {
      return NextResponse.json({ error: 'Invalid service selected' }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(imageFile.type)) {
      return NextResponse.json({ error: 'Image must be PNG, JPEG, or WEBP' }, { status: 400 });
    }
    if (imageFile.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: 'Image too large (max 25MB)' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured. Add OPENAI_API_KEY to .env.local.' },
        { status: 500 },
      );
    }

    const openai = new OpenAI({ apiKey });

    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const openAiFile = await toFile(buffer, imageFile.name || 'upload.jpg', {
      type: imageFile.type,
    });

    const response = await openai.images.edit({
      model: 'gpt-image-2',
      image: openAiFile,
      prompt: PROMPTS[service],
      n: 1,
      size: '1024x1024',
    });

    const b64 = response.data?.[0]?.b64_json;
    if (!b64) {
      return NextResponse.json({ error: 'No image returned from AI. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ editedImage: `data:image/png;base64,${b64}` });
  } catch (err: unknown) {
    console.error('[ai-preview]', err);
    const message = err instanceof Error ? err.message : 'Unexpected error. Please try again.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
