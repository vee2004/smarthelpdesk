FROM eclipse-temurin:17-jdk-alpine
VOLUME /tmp
COPY target/*.jar ticket-service.jar
ENTRYPOINT ["java","-jar","/ticket-service.jar"]
EXPOSE 8081
