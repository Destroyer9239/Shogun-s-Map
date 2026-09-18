$names = 'Yamashiro,Yamato,Kawachi,Izumi,Settsu,Iga,Ise,Shima,Owari,Mikawa,Totomi,Suruga,Izu,Kai,Sagami,Musashi,Awa2,Kazusa,Shimosa,Hitachi,Omi,Mino,Hida,Shinano,Kozuke,Shimotsuke,Mutsu,Dewa,Wakasa,Echizen,Kaga,Noto,Etchu,Echigo,Sado,Tanba,Tango,Tajima,Inaba,Hoki,Izumo,Iwami,Oki,Harima,Mimasaka,Bizen,Bitchu,Bingo,Aki,Suo,Nagato,Kii,Awaji,Awa,Sanuki,Iyo,Tosa,Chikuzen,Chikugo,Buzen,Bungo,Hizen,Higo,Hyuga,Osumi,Satsuma,Iki,Tsushima'.Split(',')
New-Item -ItemType Directory -Force assets/source/locator-maps | Out-Null
$dest = (Resolve-Path assets/source/locator-maps).Path
$names | ForEach-Object -Parallel {
 $name=$_; $file="Provinces_of_Japan-$name.svg"
 $md=[System.Security.Cryptography.MD5]::HashData([System.Text.Encoding]::UTF8.GetBytes($file)); $h=[Convert]::ToHexString($md).ToLower()
 $url="https://upload.wikimedia.org/wikipedia/commons/$($h.Substring(0,1))/$($h.Substring(0,2))/$file"
 try {Invoke-WebRequest -Uri $url -OutFile "$using:dest/$name.svg" -ErrorAction Stop; "$name OK"} catch {"$name FAILED"}
} -ThrottleLimit 3
