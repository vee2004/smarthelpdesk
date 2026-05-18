FROM eclipse-temurin:17-jdk-alpine
VOLUME /tmp
COPY target/*.jar gateway-service.jar
ENTRYPOINT ["java","-jar","/gateway-service.jar"]
EXPOSE 8080
