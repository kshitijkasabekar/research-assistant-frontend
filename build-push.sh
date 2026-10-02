# gcp

source .env
PROJECT_ID=$PROJECT_ID
IMAGE_NAME=$IMAGE_NAME
REGION=$REGION

echo $PROJECT_ID
echo $IMAGE_NAME
echo $REGION


docker build --platform linux/amd64 -t $IMAGE_NAME -f Dockerfile.gcp .
docker tag $IMAGE_NAME $REGION-docker.pkg.dev/$PROJECT_ID/$IMAGE_NAME/$IMAGE_NAME
docker push $REGION-docker.pkg.dev/$PROJECT_ID/$IMAGE_NAME/$IMAGE_NAME