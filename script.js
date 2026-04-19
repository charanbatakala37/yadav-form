
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        // Standard Interaction Sound
        function playPop() {
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.frequency.setValueAtTime(600, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); osc.stop(audioCtx.currentTime + 0.1);
        }

        // Funny Comedy "Success" Sound (Slide Whistle + Ta-da)
        function playFunnySuccess() {
            const now = audioCtx.currentTime;
            
            // Slide whistle effect
            const whistle = audioCtx.createOscillator();
            const wGain = audioCtx.createGain();
            whistle.frequency.setValueAtTime(400, now);
            whistle.frequency.linearRampToValueAtTime(800, now + 0.3);
            whistle.frequency.linearRampToValueAtTime(400, now + 0.6);
            wGain.gain.setValueAtTime(0, now);
            wGain.gain.linearRampToValueAtTime(0.1, now + 0.1);
            wGain.gain.linearRampToValueAtTime(0, now + 0.6);
            whistle.connect(wGain); wGain.connect(audioCtx.destination);
            whistle.start(now); whistle.stop(now + 0.6);

            // The "Ta-da" chord
            [523.25, 659.25, 783.99].forEach((freq, i) => {
                const tada = audioCtx.createOscillator();
                const tGain = audioCtx.createGain();
                tada.frequency.value = freq;
                tGain.gain.setValueAtTime(0, now + 0.7);
                tGain.gain.linearRampToValueAtTime(0.1, now + 0.8);
                tGain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
                tada.connect(tGain); tGain.connect(audioCtx.destination);
                tada.start(now + 0.7); tada.stop(now + 1.5);
            });
        }

        // Loader
        window.onload = () => {
            setTimeout(() => {
                document.getElementById('loader').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('loader').style.display = 'none';
                    document.getElementById('mainContainer').classList.add('active');
                }, 800);
            }, 2000);
        };

        // UI Listeners
        document.querySelectorAll('input, select').forEach(el => el.addEventListener('focus', playPop));

        function togglePass(id, btn) {
            const input = document.getElementById(id);
            input.type = input.type === 'password' ? 'text' : 'password';
            btn.innerText = input.type === 'password' ? 'VIEW' : 'HIDE';
            playPop();
        }

        document.getElementById('pass').addEventListener('input', (e) => {
            const val = e.target.value;
            const bar = document.getElementById('strength-bar');
            let s = 0;
            if(val.length > 6) s += 30;
            if(/[A-Z]/.test(val)) s += 40;
            if(/[0-9]/.test(val)) s += 30;
            bar.style.width = s + '%';
            bar.style.background = s < 50 ? '#f87171' : s < 80 ? '#fbbf24' : '#4ade80';
        });

        document.getElementById('proForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if(document.getElementById('pass').value !== document.getElementById('confirmPass').value) {
                alert("Passwords aren't twins! Fix them."); return;
            }

            playFunnySuccess();
            document.getElementById('formContent').style.display = 'none';
            document.getElementById('result').style.display = 'block';
            document.getElementById('summary').innerHTML = `
                <p><strong>Alias:</strong> ${document.getElementById('prefix').value} ${document.getElementById('fname').value} ${document.getElementById('lname').value}</p>
                <p><strong>Handle:</strong> @${document.getElementById('uname').value}</p>
                <p><strong>Inbox:</strong> ${document.getElementById('email').value}</p>
                <p><strong>Born:</strong> ${document.getElementById('dob').value}</p>
            `;
        });