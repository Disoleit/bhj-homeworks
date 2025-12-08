const xhr = new XMLHttpRequest()

xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses')
xhr.onload = function() {
    if (xhr.status === 200) {
        try {
            // Парсим JSON ответ
            const data = JSON.parse(xhr.responseText);
            console.log('Данные получены:', data);}}}


xhr.send()