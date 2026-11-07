from PIL import Image, ImageEnhance
import sys

def enhance_image(input_path, output_path):
    try:
        with Image.open(input_path) as img:
            # Increase resolution (e.g., 2x)
            new_size = (img.width * 2, img.height * 2)
            img_resized = img.resize(new_size, Image.LANCZOS)
            
            # Enhance sharpness
            enhancer = ImageEnhance.Sharpness(img_resized)
            img_sharpened = enhancer.enhance(1.5) # 1.5x sharpness
            
            # Enhance contrast slightly to make it pop
            enhancer = ImageEnhance.Contrast(img_sharpened)
            img_final = enhancer.enhance(1.1)
            
            img_final.save(output_path, quality=95)
            print(f"Successfully enhanced and saved to {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    input_file = "/Users/samuelvalenzuela/Downloads/WhatsApp Image 2026-07-29 at 18.12.55.jpeg"
    output_file = "/Users/samuelvalenzuela/Desktop/WEB DEVELOP/RED PROV/assets/gallery/gal-79.jpg"
    enhance_image(input_file, output_file)
