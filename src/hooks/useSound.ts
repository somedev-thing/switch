import { useMemo } from 'react';
import { Howl } from 'howler';

export default function useSwitchSound() {
  const sounds = useMemo(() => {
    return {
      clickOn: new Howl({
        src: ['/sounds/click-on.mp3'], // User needs to provide this
        volume: 0.8,
      }),
      clickOff: new Howl({
        src: ['/sounds/click-off.mp3'], // User needs to provide this
        volume: 0.6,
      }),
      hum: new Howl({
        src: ['/sounds/hum.mp3'], // Loop for "Overload" state
        loop: true,
        volume: 0.3,
      }),
    };
  }, []);

  const playClick = (isOn: boolean) => {
    if (isOn) {
      sounds.clickOn.play();
    } else {
      sounds.clickOff.play();
    }
  };

  const setHum = (play: boolean) => {
    if (play) {
        if (!sounds.hum.playing()) sounds.hum.play();
        sounds.hum.fade(0, 0.3, 1000);
    } else {
        sounds.hum.fade(0.3, 0, 500);
        setTimeout(() => sounds.hum.stop(), 500);
    }
  };

  return { playClick, setHum };
}
