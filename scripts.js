 document.querySelector('.swap-btn').addEventListener('click', function() {
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            document.getElementById('from').value = to;
            document.getElementById('to').value = from;
        });

        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });

        document.querySelectorAll('.booking-options button').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.booking-options button').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
