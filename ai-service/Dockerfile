FROM eclipse-temurin:17-jdk-alpine
VOLUME /tmp
COPY target/*.jar ai-service.jar
ENTRYPOINT ["java","-jar","/ai-service.jar"]
EXPOSE 8083
