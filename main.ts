input.onButtonPressed(Button.A, function () {
    alarmThreshold += -1
    basic.showNumber(alarmThreshold)
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(temperature)
})
input.onButtonPressed(Button.B, function () {
    alarmThreshold += 1
    serial.writeValue("threshold", alarmThreshold)
    basic.showNumber(alarmThreshold)
})
let alarmState = 0
let temperature = 0
let alarmThreshold = 0
basic.showIcon(IconNames.Heart)
let strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
strip.setBrightness(40)
strip.showColor(neopixel.colors(NeoPixelColors.Blue))
alarmThreshold = 32
basic.forever(function () {
    temperature = input.temperature()
    if (temperature > alarmThreshold) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
        alarmState = 1
    } else if (temperature >= alarmThreshold - 2) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Yellow))
        alarmState = 0
    } else {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
        alarmState = 0
    }
    strip.show()
    basic.pause(200)
})
