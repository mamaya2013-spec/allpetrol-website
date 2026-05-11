from PIL import Image

def process():
    img = Image.open('assets/logo.png').convert('RGBA')
    data = img.getdata()
    
    new_data = []
    for r, g, b, a in data:
        if a > 0:
            # If it's a grayscale pixel (black, gray) and not too bright
            if max(r,g,b) - min(r,g,b) < 30 and sum((r,g,b))/3 < 150:
                # Make it white
                new_data.append((255, 255, 255, a))
            else:
                new_data.append((r,g,b,a))
        else:
            new_data.append((r,g,b,a))
            
    img.putdata(new_data)
    img.save('assets/logo_white.png')
    print("Saved assets/logo_white.png")

process()
