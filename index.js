var axios = require("axios");
(async()=>{
const response = await axios.post(
  'https://chungchi365.com/ajaxs/client/locket-gold.php',
  new URLSearchParams({
    'email': 'andangbayacc@gmail.com',
    'password': 'Nguyenan2502@'
  }),
  {
    headers: {
      'Accept': 'application/json, text/javascript, */*; q=0.01',
      'Accept-Language': 'en-US,en;q=0.9',
      'Connection': 'keep-alive',
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      'Origin': 'https://chungchi365.com',
      'Referer': 'https://chungchi365.com/client/locket?fbclid=IwY2xjawNK8KlleHRuA2FlbQIxMABicmlkETExTlRqaWo3MHlMRkRtN2hOAR6IANKY-YkIJrdNVm7YufvynvPHnVQ0AmhWGnib_3lnYuPimS3Tzgc3PWcm7Q_aem_-3ToMRmbSYBByNFaHJHROA',
      'Sec-Fetch-Dest': 'empty',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Site': 'same-origin',
      'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1 Edg/140.0.0.0',
      'X-Requested-With': 'XMLHttpRequest',
      'Cookie': 'PHPSESSID=49j76g5r6kk3itqpeareulg1n1; token=dfdf8fee4e74f9fce205d730a6e276c1; vfw=2bf6de655785152d67beeb2869e6fe59'
    }
  }
);
console.log(response.data)
})()
