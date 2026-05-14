radio.onReceivedNumber(function (receivedNumber) {
    mover = receivedNumber
    if (mover == 1) {
        mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Run, 90)
        mbit_Robot.RGB_Car_Program().show()
        basic.showArrow(ArrowNames.North)
    } else if (mover == 2) {
        mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Left, 70)
        mbit_Robot.RGB_Car_Program().show()
        basic.showArrow(ArrowNames.East)
    } else if (mover == 3) {
        mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Back, 90)
        mbit_Robot.RGB_Car_Program().show()
        basic.showArrow(ArrowNames.South)
    } else if (mover == 4) {
        mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Right, 70)
        mbit_Robot.RGB_Car_Program().show()
        basic.showArrow(ArrowNames.West)
    } else if (mover == 0) {
        mbit_Robot.CarCtrl(mbit_Robot.CarState.Car_Stop)
    }
})
let mover = 0
radio.setGroup(2)
