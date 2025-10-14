# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json và package-lock.json (hoặc yarn.lock) trước
# Điều này tận dụng Docker layer caching tốt hơn
# Nếu package.json không thay đổi, Docker sẽ không chạy lại npm install
COPY package*.json ./
# Nếu dùng yarn:
# COPY package.json yarn.lock ./

RUN npm install
# Nếu dùng yarn:
# RUN yarn install

# Copy toàn bộ source code
COPY . .

RUN npm run build
# Giả sử output là thư mục 'dist'. Nếu là 'build', hãy thay đổi bên dưới.

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine
# Sử dụng stable-alpine cho sự ổn định hơn một chút

# Xoá config mặc định của Nginx nếu bạn muốn file config của bạn là duy nhất
# RUN rm /etc/nginx/conf.d/default.conf

# Copy file build từ stage 'builder' vào thư mục Nginx phục vụ web
# Thay 'dist' bằng 'build' nếu React app của bạn output vào thư mục 'build'
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy file nginx.conf từ thư mục gốc của project (nơi có Dockerfile)
# File này sẽ được sử dụng nếu bạn không mount config từ docker-compose.yml.
# Khi bạn mount từ docker-compose.yml, file được mount sẽ ghi đè lên file này.
COPY nginx.conf /etc/nginx/nginx.conf
# Nếu file nginx.conf của bạn nằm trong thư mục con, ví dụ ./nginx_for_dockerfile/nginx.conf
# thì bạn cần sửa đường dẫn: COPY ./nginx_for_dockerfile/nginx.conf /etc/nginx/conf.d/default.conf

# Expose cổng Nginx (chủ yếu mang tính tài liệu, việc map cổng thực sự diễn ra ở docker-compose.yml)
EXPOSE 80
#EXPOSE 443

# Lệnh mặc định để khởi động Nginx
CMD ["nginx", "-g", "daemon off;"]
