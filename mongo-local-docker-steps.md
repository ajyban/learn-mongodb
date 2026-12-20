# Steps to run mongodb server locally using docker

```
docker run -d \
  --name mongodb-local \
  -p 27017:27017 \
  -v mongodb_data:/data/db \
  mongodb/mongodb-community-server:latest
```

```
docker exec -it mongodb-local mongosh
```