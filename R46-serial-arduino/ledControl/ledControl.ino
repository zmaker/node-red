void setup() {
  Serial.begin(9600);
  pinMode(10, OUTPUT);
}

void loop() {
  if (Serial.available()) {
    char ch = Serial.read();
    if (ch == 'a') {
      digitalWrite(10, HIGH);
    } else if (ch == 's') {
      digitalWrite(10, LOW);
    }
  }

}
