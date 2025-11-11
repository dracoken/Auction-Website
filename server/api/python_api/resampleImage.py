import sys
import PIL
from PIL import Image

# we need to pass in 5 arguements. 1 input path, 2 output path, 3 size of orginal file, 4 new dimensions x, 5 new dimensions y
input_path = sys.argv[1]
output_path = sys.argv[2]
ogSize = sys.argv[3] #do we need this?
newX = sys.argv[4]
newY = sys.argv[5]

def resize_image(input_path, output_path, size):
    with Image.open(input_path) as img:
        img = img.resize(size, Image.LANCZOS)
        img.save(output_path)

resize_image('input.jpg', 'output.jpg', (newX, newY))
